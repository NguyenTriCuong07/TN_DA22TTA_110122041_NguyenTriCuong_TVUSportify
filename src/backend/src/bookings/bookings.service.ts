import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { CreateBookingDto } from "./dto/create-booking.dto";
import { UpdateBookingDetailsDto } from "./dto/update-booking-details.dto";
import { UpdateBookingPaymentDto } from "./dto/update-booking-payment.dto";
import { UpdateBookingDto } from "./dto/update-booking.dto";
import { Booking, BookingDocument, bookingStatuses } from "./booking.schema";
import { Facility, FacilityDocument } from "../facilities/facility.schema";
import { Maintenance, MaintenanceDocument } from "../maintenance/maintenance.schema";

type FacilityConflictContext = {
    requestedId: string;
    requestedName: string;
    childIds: string[];
    parentIds: string[];
    allIds: Types.ObjectId[];
    nameById: Map<string, string>;
};

type SepayWebhookPayload = Record<string, unknown>;
type SepayTransaction = Record<string, unknown>;

@Injectable()
export class BookingsService {
    constructor(
        @InjectModel(Booking.name) private readonly bookingModel: Model<BookingDocument>,
        @InjectModel(Maintenance.name) private readonly maintenanceModel: Model<MaintenanceDocument>,
        @InjectModel(Facility.name) private readonly facilityModel: Model<FacilityDocument>
    ) { }

    private getIdValue(value: unknown) {
        return value instanceof Types.ObjectId ? value.toString() : String(value);
    }

    private normalizeText(value?: string) {
        return String(value || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase();
    }

    private getImageKey(value?: string) {
        return value?.startsWith("data:image/") ? "" : value || "";
    }

    private normalizePaymentMethod(value?: string) {
        return this.normalizeText(value).replace(/[^a-z0-9]/g, "");
    }

    private isBankTransferPayment(value?: string) {
        const method = this.normalizePaymentMethod(value);
        return ["banktransfer", "transfer", "chuyenkhoan", "sepay"].includes(method);
    }

    private buildPaymentCode(bookingId: string) {
        return `TVU${bookingId.slice(-8).toUpperCase()}`;
    }

    private getPaymentConfig() {
        return {
            bankName: process.env.PAYMENT_BANK_NAME || "Ngan hang dang cap nhat",
            bankCode: process.env.PAYMENT_BANK_CODE || "",
            accountNumber: process.env.PAYMENT_BANK_ACCOUNT || "",
            accountName: process.env.PAYMENT_BANK_ACCOUNT_NAME || "TVU Sportify",
        };
    }

    private getWebhookApiKey() {
        return process.env.SEPAY_WEBHOOK_API_KEY || "";
    }

    private getSepayApiConfig() {
        return {
            baseUrl: process.env.SEPAY_API_BASE_URL || "https://userapi.sepay.vn/v2",
            bearerToken: process.env.SEPAY_API_BEARER_TOKEN || "",
        };
    }

    private extractText(value: unknown) {
        return typeof value === "string" ? value : "";
    }

    private extractNumber(value: unknown) {
        if (typeof value === "number") {
            return value;
        }
        if (typeof value === "string") {
            const compact = value.replace(/[^\d.,-]/g, "");
            const normalized = compact.includes(",")
                ? compact.replace(/\./g, "").replace(",", ".")
                : compact.replace(/\./g, "");
            const parsed = Number(normalized);
            return Number.isFinite(parsed) ? parsed : 0;
        }
        return 0;
    }

    private getWebhookPaymentCode(payload: SepayWebhookPayload) {
        const candidates = [
            payload.code,
            payload.paymentCode,
            payload.payment_code,
            payload.content,
            payload.description,
            payload.transaction_content,
            payload.transferContent,
        ]
            .map((value) => this.extractText(value))
            .filter(Boolean);
        const joined = candidates.join(" ").toUpperCase();
        return joined.match(/TVU[A-Z0-9]{8,}/)?.[0] || "";
    }

    private getWebhookAmount(payload: SepayWebhookPayload) {
        return Math.max(
            this.extractNumber(payload.transferAmount),
            this.extractNumber(payload.amount),
            this.extractNumber(payload.money),
            this.extractNumber(payload.value)
        );
    }

    private getWebhookTransactionId(payload: SepayWebhookPayload) {
        return (
            this.extractText(payload.id) ||
            this.extractText(payload.transactionId) ||
            this.extractText(payload.transaction_id) ||
            this.extractText(payload.referenceCode) ||
            this.extractText(payload.reference_code)
        );
    }

    private getMoneyFromNote(notes: string | undefined, label: string) {
        const line = String(notes || "")
            .split(/\r?\n/)
            .map((item) => item.trim())
            .find((item) => this.normalizeText(item).startsWith(this.normalizeText(`${label}:`)));
        if (!line) {
            return 0;
        }
        return this.extractNumber(line.slice(line.indexOf(":") + 1));
    }

    private async calculatePaymentAmount(dto: CreateBookingDto) {
        const totalFromNote = this.getMoneyFromNote(dto.notes, "Thành tiền");
        if (totalFromNote > 0) {
            return Math.round(totalFromNote);
        }

        const facility = await this.facilityModel.findById(dto.facilityId).lean();
        const durationHours = Math.max(0, (dto.endTime.getTime() - dto.startTime.getTime()) / 36e5);
        const courtPrice = Number(facility?.pricePerHour || 0) * durationHours;
        const bookingPrice = this.isMatchingCourtRequest(dto) ? Math.round(courtPrice / 2) : courtPrice;
        const surcharge = dto.purpose === "Sự kiện" ? Math.round(bookingPrice * 0.3) : 0;
        return Math.round(bookingPrice + surcharge);
    }

    private getTransactionList(payload: unknown): SepayTransaction[] {
        if (Array.isArray(payload)) {
            return payload.filter((item): item is SepayTransaction => Boolean(item) && typeof item === "object");
        }
        if (!payload || typeof payload !== "object") {
            return [];
        }
        const response = payload as Record<string, unknown>;
        const candidates = [response.data, response.transactions, response.items, response.records];
        for (const candidate of candidates) {
            if (Array.isArray(candidate)) {
                return candidate.filter((item): item is SepayTransaction => Boolean(item) && typeof item === "object");
            }
        }
        return [];
    }

    private getTransactionAmountIn(transaction: SepayTransaction) {
        return Math.max(
            this.extractNumber(transaction.amount_in),
            this.extractNumber(transaction.amountIn),
            this.extractNumber(transaction.transferAmount),
            this.extractNumber(transaction.amount),
            this.extractNumber(transaction.money)
        );
    }

    private getTransactionDate(transaction: SepayTransaction) {
        const rawDate =
            this.extractText(transaction.transaction_date) ||
            this.extractText(transaction.transactionDate) ||
            this.extractText(transaction.created_at) ||
            this.extractText(transaction.createdAt);
        const parsed = rawDate ? new Date(rawDate) : new Date();
        return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
    }

    private getTransactionContent(transaction: SepayTransaction) {
        return (
            this.extractText(transaction.transaction_content) ||
            this.extractText(transaction.transactionContent) ||
            this.extractText(transaction.content) ||
            this.extractText(transaction.description)
        );
    }

    private getTransactionId(transaction: SepayTransaction) {
        return (
            this.extractText(transaction.id) ||
            this.extractText(transaction.reference_number) ||
            this.extractText(transaction.referenceNumber) ||
            this.extractText(transaction.reference_code) ||
            this.extractText(transaction.referenceCode)
        );
    }

    private async markBookingPaid(booking: BookingDocument, paidAmount: number, transactionId?: string, note?: string, paidAt?: Date) {
        const expectedAmount = booking.paymentAmount || 0;
        if (expectedAmount > 0 && paidAmount < expectedAmount) {
            booking.paymentStatus = "failed";
            booking.paidAmount = paidAmount;
            booking.paymentNote = `So tien nhan duoc ${paidAmount} nho hon so tien can chuyen ${expectedAmount}.`;
            await booking.save();
            throw new BadRequestException("So tien chuyen khoan chua du");
        }

        booking.paymentStatus = "paid";
        booking.paidAmount = paidAmount || expectedAmount;
        booking.paidAt = paidAt || new Date();
        booking.paymentTransactionId = transactionId;
        booking.paymentNote = note || booking.paymentCode;
        await booking.save();
    }

    private getAmountFallbackTolerance() {
        return Number(process.env.SEPAY_AMOUNT_FALLBACK_TOLERANCE || 10000);
    }

    private async fetchSepayTransactions(
        paymentCode: string,
        expectedAmount: number,
        createdAt?: Date,
        options: { requirePaymentCode?: boolean } = { requirePaymentCode: true }
    ) {
        const { baseUrl, bearerToken } = this.getSepayApiConfig();
        if (!bearerToken) {
            throw new BadRequestException("Chua cau hinh SEPAY_API_BEARER_TOKEN");
        }

        const params = new URLSearchParams({
            transfer_type: "in",
            amount_in_min: String(Math.max(0, expectedAmount)),
            transaction_date_sort: "desc",
            per_page: "20",
            timestamp_format: "iso8601",
        });
        if (options.requirePaymentCode) {
            params.set("q", paymentCode);
            params.set("transaction_content", paymentCode);
        } else {
            params.set("amount_in_max", String(Math.max(0, expectedAmount + this.getAmountFallbackTolerance())));
        }
        if (createdAt) {
            params.set("transaction_date_from", createdAt.toISOString().slice(0, 19).replace("T", " "));
        }

        const response = await fetch(`${baseUrl.replace(/\/$/, "")}/transactions?${params.toString()}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${bearerToken}`,
                Accept: "application/json",
            },
        });
        const text = await response.text();
        let data: unknown = null;
        try {
            data = text ? JSON.parse(text) : null;
        } catch {
            data = null;
        }
        if (!response.ok) {
            throw new BadRequestException(`Khong truy van duoc SePay (${response.status})`);
        }
        return this.getTransactionList(data);
    }

    private async isTransactionAlreadyUsed(transactionId: string, bookingId: string) {
        if (!transactionId) {
            return false;
        }
        const existing = await this.bookingModel.exists({
            _id: { $ne: new Types.ObjectId(bookingId) },
            paymentTransactionId: transactionId,
            paymentStatus: "paid",
        });
        return Boolean(existing);
    }

    buildPublicPaymentInfo(booking: BookingDocument) {
        const paymentConfig = this.getPaymentConfig();
        return {
            bookingId: booking.id,
            paymentMethod: booking.paymentMethod || "",
            paymentStatus: booking.paymentStatus || "unpaid",
            paymentCode: booking.paymentCode || "",
            paymentAmount: booking.paymentAmount || 0,
            paidAmount: booking.paidAmount || 0,
            paidAt: booking.paidAt,
            bankName: paymentConfig.bankName,
            bankCode: paymentConfig.bankCode,
            accountNumber: paymentConfig.accountNumber,
            accountName: paymentConfig.accountName,
            transferContent: booking.paymentCode || "",
        };
    }

    private isFootballFacility(facility: { name?: string; type?: string; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${facility.type || ""} ${this.getImageKey(facility.imageUrl)}`);
        return text.includes("bong da") || text.includes("football");
    }

    private isSmallFootballCourt(facility: { name?: string; courtType?: string; capacity?: number; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${this.getImageKey(facility.imageUrl)}`);
        return facility.courtType === "5" || facility.capacity === 10 || text.includes("football-5") || /\bsan 5|\b5 nguoi|\b5a\b|\b5b\b|\b5c\b/.test(text);
    }

    private isMergedFootballCourt(facility: { name?: string; courtType?: string; capacity?: number; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${this.getImageKey(facility.imageUrl)}`);
        return facility.courtType === "7" || facility.capacity === 14 || text.includes("football-7") || /\bsan 7|\b7 nguoi\b/.test(text);
    }

    private isIndoorVolleyballCourt(facility: { name?: string; type?: string; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${facility.type || ""} ${this.getImageKey(facility.imageUrl)}`);
        return text.includes("volleyball-indoor") || (text.includes("bong chuyen") && text.includes("trong"));
    }

    private isBadmintonCourt(facility: { name?: string; type?: string; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${facility.type || ""} ${this.getImageKey(facility.imageUrl)}`);
        return text.includes("cau long") || text.includes("badminton");
    }

    private isBasketballCourt(facility: { name?: string; type?: string; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${facility.type || ""} ${this.getImageKey(facility.imageUrl)}`);
        return text.includes("bong ro") || text.includes("basketball");
    }

    private isPickleballCourt(facility: { name?: string; type?: string; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${facility.type || ""} ${this.getImageKey(facility.imageUrl)}`);
        return text.includes("pickleball") || text.includes("pickle");
    }

    private async getFacilityConflictContext(facilityId: string): Promise<FacilityConflictContext> {
        const requestedFacility = await this.facilityModel.findById(facilityId).lean();
        if (!requestedFacility) {
            throw new NotFoundException("Không tìm thấy sân");
        }

        const requestedObjectId = new Types.ObjectId(facilityId);
        const childIds = (requestedFacility.childFacilityIds || []).map((id) => this.getIdValue(id));
        const parentIds = new Set<string>();

        if (requestedFacility.parentFacilityId) {
            parentIds.add(this.getIdValue(requestedFacility.parentFacilityId));
        }

        const parentFacilities = await this.facilityModel
            .find({ childFacilityIds: requestedObjectId }, { _id: 1 })
            .lean();
        parentFacilities.forEach((facility) => parentIds.add(this.getIdValue(facility._id)));

        if (this.isFootballFacility(requestedFacility)) {
            const footballFacilities = await this.facilityModel
                .find({}, { name: 1, type: 1, courtType: 1, capacity: 1, imageUrl: 1 })
                .lean();
            const relatedFootballFacilities = footballFacilities.filter((facility) => this.isFootballFacility(facility));

            if (this.isMergedFootballCourt(requestedFacility)) {
                relatedFootballFacilities
                    .filter((facility) => this.isSmallFootballCourt(facility))
                    .forEach((facility) => childIds.push(this.getIdValue(facility._id)));
            }

            if (this.isSmallFootballCourt(requestedFacility)) {
                relatedFootballFacilities
                    .filter((facility) => this.isMergedFootballCourt(facility))
                    .forEach((facility) => parentIds.add(this.getIdValue(facility._id)));
            }
        }

        if (this.isIndoorVolleyballCourt(requestedFacility) || this.isBadmintonCourt(requestedFacility)) {
            const indoorFacilities = await this.facilityModel
                .find({}, { name: 1, type: 1, imageUrl: 1 })
                .lean();

            if (this.isIndoorVolleyballCourt(requestedFacility)) {
                indoorFacilities
                    .filter((facility) => this.isBadmintonCourt(facility))
                    .forEach((facility) => childIds.push(this.getIdValue(facility._id)));
            }

            if (this.isBadmintonCourt(requestedFacility)) {
                indoorFacilities
                    .filter((facility) => this.isIndoorVolleyballCourt(facility))
                    .forEach((facility) => parentIds.add(this.getIdValue(facility._id)));
            }
        }

        if (this.isBasketballCourt(requestedFacility) || this.isPickleballCourt(requestedFacility)) {
            const indoorFacilities = await this.facilityModel
                .find({}, { name: 1, type: 1, imageUrl: 1 })
                .lean();

            if (this.isBasketballCourt(requestedFacility)) {
                indoorFacilities
                    .filter((facility) => this.isPickleballCourt(facility))
                    .forEach((facility) => childIds.push(this.getIdValue(facility._id)));
            }

            if (this.isPickleballCourt(requestedFacility)) {
                indoorFacilities
                    .filter((facility) => this.isBasketballCourt(facility))
                    .forEach((facility) => parentIds.add(this.getIdValue(facility._id)));
            }
        }

        const relatedIds = Array.from(new Set([facilityId, ...childIds, ...Array.from(parentIds)]));
        const allIds = relatedIds.map((id) => new Types.ObjectId(id));
        const facilities = await this.facilityModel.find({ _id: { $in: allIds } }, { name: 1 }).lean();
        const nameById = new Map(facilities.map((facility) => [this.getIdValue(facility._id), facility.name]));

        return {
            requestedId: facilityId,
            requestedName: requestedFacility.name,
            childIds,
            parentIds: Array.from(parentIds),
            allIds,
            nameById,
        };
    }

    private buildBookingConflictMessage(conflictFacilityId: string, context: FacilityConflictContext) {
        const conflictName = context.nameById.get(conflictFacilityId) || "Sân liên quan";
        if (conflictFacilityId === context.requestedId) {
            return `${context.requestedName} đã có người đặt trong khung giờ này.`;
        }
        if (context.childIds.includes(conflictFacilityId)) {
            return `Không thể đặt ${context.requestedName} vì ${conflictName} đã được đặt trong khung giờ này.`;
        }
        if (context.parentIds.includes(conflictFacilityId)) {
            return `Sân này không khả dụng vì ${conflictName} đã được đặt trong khung giờ này.`;
        }
        return "Khung thời gian này đã có lịch đặt.";
    }

    private isMatchingCourtRequest(value: { requestType?: string; purpose?: string; notes?: string }) {
        const text = this.normalizeText(`${value.requestType || ""} ${value.purpose || ""} ${value.notes || ""}`);
        return (
            text.includes("san ghep") ||
            text.includes("san cap") ||
            text.includes("matching") ||
            text.includes("tim doi")
        );
    }

    private isExclusiveCourtRequest(value: { requestType?: string; purpose?: string; notes?: string }) {
        const text = this.normalizeText(`${value.requestType || ""} ${value.purpose || ""} ${value.notes || ""}`);
        return (
            text.includes("san nguyen") ||
            text.includes("san trong") ||
            text.includes("exclusive") ||
            text.includes("bao san")
        );
    }

    private buildCourtModeConflictMessage(context: FacilityConflictContext, isMatchingRequest: boolean) {
        if (isMatchingRequest) {
            return `${context.requestedName} đã đủ 2 đội trong khung giờ sân ghép này.`;
        }
        return `${context.requestedName} đã có lịch trong khung giờ này. Nếu chọn Sân nguyên, người đặt sẽ bao sân và không thể ghép thêm đội.`;
    }

    private ensureValidTimeRange(startTime: Date, endTime: Date) {
        if (startTime >= endTime) {
            throw new BadRequestException("Thời gian kết thúc phải sau thời gian bắt đầu");
        }
    }

    private ensureNotInPast(startTime: Date) {
        if (startTime.getTime() < Date.now()) {
            throw new BadRequestException("Ngày giờ đặt sân phải bằng hoặc trễ hơn thời điểm hiện tại");
        }
    }

    private ensureWithinApprovalWindow(startTime: Date, endTime: Date) {
        const now = new Date();
        if (startTime.getTime() < now.getTime()) {
            throw new BadRequestException("Không thể duyệt phiếu đặt sân đã qua thời gian bắt đầu.");
        }

        const vietnamOffset = 7 * 60 * 60 * 1000;
        const vietnamNow = new Date(now.getTime() + vietnamOffset);
        const endOfTomorrow = new Date(
            Date.UTC(
                vietnamNow.getUTCFullYear(),
                vietnamNow.getUTCMonth(),
                vietnamNow.getUTCDate() + 2
            ) - vietnamOffset
        );

        if (startTime.getTime() >= endOfTomorrow.getTime() || endTime.getTime() > endOfTomorrow.getTime()) {
            throw new BadRequestException("Chỉ được duyệt phiếu đặt sân trong ngày hôm nay và ngày kế tiếp.");
        }
    }

    private async ensureAccountHasNoOverlappingBooking(
        createdBy: string | Types.ObjectId | undefined,
        startTime: Date,
        endTime: Date,
        excludeBookingId?: string
    ) {
        if (!createdBy) {
            return;
        }

        const accountId = createdBy instanceof Types.ObjectId ? createdBy : new Types.ObjectId(createdBy);
        const filter: Record<string, unknown> = {
            createdBy: accountId,
            status: { $in: ["pending", "approved"] },
            startTime: { $lt: endTime },
            endTime: { $gt: startTime },
        };
        if (excludeBookingId) {
            filter._id = { $ne: new Types.ObjectId(excludeBookingId) };
        }

        const overlappingBooking = await this.bookingModel.findOne(filter).lean();
        if (overlappingBooking) {
            const courtName = overlappingBooking.courtName || "một sân khác";
            throw new BadRequestException(
                `Tài khoản này đã đặt ${courtName} trong khung giờ bị trùng. Mỗi tài khoản chỉ được đặt một sân trong cùng thời gian. Vui lòng chọn khung giờ khác hoặc đăng nhập bằng tài khoản khác.`
            );
        }
    }

    private async ensureNoConflicts(
        facilityId: string,
        startTime: Date,
        endTime: Date,
        excludeBookingId?: string,
        conflictStatuses: string[] = ["pending", "approved"],
        courtMode: { requestType?: string; purpose?: string; notes?: string } = {}
    ) {
        const context = await this.getFacilityConflictContext(facilityId);
        const bookingFilter: Record<string, unknown> = {
            facilityId: { $in: context.allIds },
            status: { $in: conflictStatuses },
            startTime: { $lt: endTime },
            endTime: { $gt: startTime },
        };
        if (excludeBookingId) {
            bookingFilter._id = { $ne: new Types.ObjectId(excludeBookingId) };
        }

        const bookingConflicts = await this.bookingModel.find(bookingFilter);
        const isMatchingRequest = this.isMatchingCourtRequest(courtMode);
        if (bookingConflicts.length > 0 && !isMatchingRequest) {
            const bookingConflict = bookingConflicts[0];
            throw new BadRequestException(
                this.buildBookingConflictMessage(bookingConflict.facilityId.toString(), context)
            );
        }
        if (bookingConflicts.length > 0 && isMatchingRequest) {
            const blockingConflict = bookingConflicts.find((booking) => {
                const conflictFacilityId = booking.facilityId.toString();
                return conflictFacilityId !== context.requestedId || this.isExclusiveCourtRequest(booking);
            });
            if (blockingConflict) {
                throw new BadRequestException(
                    this.buildBookingConflictMessage(blockingConflict.facilityId.toString(), context)
                );
            }

            const existingSameFacilityBookings = bookingConflicts.filter(
                (booking) => booking.facilityId.toString() === context.requestedId
            );
            if (existingSameFacilityBookings.length >= 2) {
                throw new BadRequestException(this.buildCourtModeConflictMessage(context, true));
            }
        }

        const maintenanceConflict = await this.maintenanceModel.findOne({
            facilityId: { $in: context.allIds },
            status: { $in: ["scheduled", "in_progress"] },
            startTime: { $lt: endTime },
            endTime: { $gt: startTime },
        });
        if (maintenanceConflict) {
            const facilityName = context.nameById.get(maintenanceConflict.facilityId.toString()) || "Sân liên quan";
            throw new BadRequestException(`Khung thời gian này trùng với lịch bảo trì của ${facilityName}.`);
        }
    }

    private async rejectPendingConflictingBookings(
        facilityId: string,
        startTime: Date,
        endTime: Date,
        approvedBookingId: string,
        approvedCourtMode: { requestType?: string; purpose?: string; notes?: string } = {}
    ) {
        const context = await this.getFacilityConflictContext(facilityId);
        if (this.isMatchingCourtRequest(approvedCourtMode)) {
            const pendingConflicts = await this.bookingModel.find({
                _id: { $ne: new Types.ObjectId(approvedBookingId) },
                facilityId: { $in: context.allIds },
                status: "pending",
                startTime: { $lt: endTime },
                endTime: { $gt: startTime },
            });
            const rejectIds = pendingConflicts
                .filter(
                    (booking) =>
                        booking.facilityId.toString() !== context.requestedId ||
                        !this.isMatchingCourtRequest(booking)
                )
                .map((booking) => booking._id);
            if (rejectIds.length > 0) {
                await this.bookingModel.updateMany(
                    { _id: { $in: rejectIds } },
                    {
                        status: "rejected",
                        notes: "Tự động từ chối do trùng lịch với phiếu sân ghép đã được duyệt.",
                    }
                );
            }
            return;
        }

        await this.bookingModel.updateMany(
            {
                _id: { $ne: new Types.ObjectId(approvedBookingId) },
                facilityId: { $in: context.allIds },
                status: "pending",
                startTime: { $lt: endTime },
                endTime: { $gt: startTime },
            },
            {
                status: "rejected",
                notes: "Tự động từ chối do trùng lịch với phiếu đã được duyệt.",
            }
        );
    }

    async checkAvailability(facilityId: string, startTime: Date, endTime: Date, requestType?: string) {
        this.ensureValidTimeRange(startTime, endTime);
        this.ensureNotInPast(startTime);
        try {
            await this.ensureNoConflicts(
                facilityId,
                startTime,
                endTime,
                undefined,
                ["pending", "approved"],
                requestType ? { requestType } : {}
            );
            return {
                available: true,
                message: requestType === "Sân ghép"
                    ? "Khung giờ này vẫn còn chỗ cho một đội sân ghép."
                    : "Sân còn trống trong khung giờ này.",
            };
        } catch (error) {
            if (!requestType) {
                try {
                    await this.ensureNoConflicts(
                        facilityId,
                        startTime,
                        endTime,
                        undefined,
                        ["pending", "approved"],
                        { requestType: "Sân ghép" }
                    );
                    return {
                        available: true,
                        requestType: "Sân ghép",
                        message: "Khung giờ này đã có 1 đội và vẫn còn 1 chỗ sân ghép. Hệ thống đã chọn Sân ghép cho bạn.",
                    };
                } catch (matchingError) {
                    error = matchingError;
                }
            }
            if (error instanceof BadRequestException) {
                return {
                    available: false,
                    message: error.message,
                };
            }
            throw error;
        }
    }

    async create(dto: CreateBookingDto, createdBy?: string) {
        this.ensureValidTimeRange(dto.startTime, dto.endTime);
        this.ensureNotInPast(dto.startTime);
        await this.ensureAccountHasNoOverlappingBooking(createdBy, dto.startTime, dto.endTime);
        await this.ensureNoConflicts(dto.facilityId, dto.startTime, dto.endTime, undefined, ["pending", "approved"], dto);
        const bookingId = new Types.ObjectId();
        const isBankTransfer = this.isBankTransferPayment(dto.paymentMethod);
        const paymentAmount = await this.calculatePaymentAmount(dto);
        return this.bookingModel.create({
            _id: bookingId,
            ...dto,
            facilityId: new Types.ObjectId(dto.facilityId),
            createdBy: createdBy ? new Types.ObjectId(createdBy) : undefined,
            paymentStatus: isBankTransfer ? "pending" : "unpaid",
            paymentCode: isBankTransfer ? this.buildPaymentCode(bookingId.toString()) : undefined,
            paymentAmount,
            status: bookingStatuses[0],
        });
    }

    async findPublicPaymentInfo(id: string, phone?: string) {
        const booking = await this.bookingModel.findById(id);
        if (!booking) {
            throw new NotFoundException("Khong tim thay phieu dat");
        }
        if (booking.phone && booking.phone !== phone) {
            throw new BadRequestException("Thong tin tra cuu khong khop voi phieu dat");
        }
        return this.buildPublicPaymentInfo(booking);
    }

    validateSepayWebhookAuth(authorization?: string) {
        const apiKey = this.getWebhookApiKey();
        if (!apiKey) {
            return;
        }
        const expected = `Apikey ${apiKey}`;
        if (authorization !== expected) {
            throw new BadRequestException("Webhook khong hop le");
        }
    }

    async confirmBankTransfer(payload: SepayWebhookPayload) {
        const paymentCode = this.getWebhookPaymentCode(payload);
        if (!paymentCode) {
            throw new BadRequestException("Khong tim thay ma thanh toan trong giao dich");
        }

        const booking = await this.bookingModel.findOne({ paymentCode });
        if (!booking) {
            throw new NotFoundException("Khong tim thay phieu dat tu ma thanh toan");
        }

        const paidAmount = this.getWebhookAmount(payload);
        await this.markBookingPaid(
            booking,
            paidAmount,
            this.getWebhookTransactionId(payload),
            this.extractText(payload.content) || this.extractText(payload.description) || paymentCode
        );

        return {
            success: true,
            message: "Da xac nhan thanh toan chuyen khoan",
            bookingId: booking.id,
            paymentCode,
            paymentStatus: booking.paymentStatus,
        };
    }

    async checkBankTransferPayment(id: string, phone?: string) {
        const booking = await this.bookingModel.findById(id);
        if (!booking) {
            throw new NotFoundException("Khong tim thay phieu dat");
        }
        if (booking.phone && booking.phone !== phone) {
            throw new BadRequestException("Thong tin tra cuu khong khop voi phieu dat");
        }
        if (!booking.paymentCode) {
            throw new BadRequestException("Phieu dat nay khong co ma thanh toan chuyen khoan");
        }
        if (booking.paymentStatus === "paid") {
            return {
                found: true,
                message: "Thanh toan da duoc xac nhan truoc do",
                payment: this.buildPublicPaymentInfo(booking),
            };
        }

        const createdAt = (booking as BookingDocument & { createdAt?: Date }).createdAt;
        const transactions = await this.fetchSepayTransactions(booking.paymentCode, booking.paymentAmount || 0, createdAt);
        let matchedTransaction = transactions.find((transaction) => {
            const content = this.getTransactionContent(transaction).toUpperCase();
            const code =
                this.extractText(transaction.code).toUpperCase() ||
                this.extractText(transaction.payment_code).toUpperCase();
            const amountIn = this.getTransactionAmountIn(transaction);
            return (
                (content.includes(booking.paymentCode || "") || code === booking.paymentCode) &&
                amountIn >= (booking.paymentAmount || 0)
            );
        });

        if (!matchedTransaction) {
            const amountTransactions = await this.fetchSepayTransactions(
                booking.paymentCode,
                booking.paymentAmount || 0,
                createdAt,
                { requirePaymentCode: false }
            );
            for (const transaction of amountTransactions) {
                const transactionId = this.getTransactionId(transaction);
                const amountIn = this.getTransactionAmountIn(transaction);
                const alreadyUsed = await this.isTransactionAlreadyUsed(transactionId, booking.id);
                if (!alreadyUsed && amountIn >= (booking.paymentAmount || 0)) {
                    matchedTransaction = transaction;
                    break;
                }
            }
        }

        if (!matchedTransaction) {
            return {
                found: false,
                message: "Chua tim thay giao dich chuyen khoan phu hop tren SePay",
                payment: this.buildPublicPaymentInfo(booking),
            };
        }

        await this.markBookingPaid(
            booking,
            this.getTransactionAmountIn(matchedTransaction),
            this.getTransactionId(matchedTransaction),
            this.getTransactionContent(matchedTransaction) || booking.paymentCode,
            this.getTransactionDate(matchedTransaction)
        );

        return {
            found: true,
            message: "Da tim thay giao dich va xac nhan thanh toan",
            payment: this.buildPublicPaymentInfo(booking),
        };
    }

    async findAll(filters: {
        status?: string;
        facilityId?: string;
        requester?: string;
        purpose?: string;
        from?: string;
        to?: string;
    }) {
        const filter: Record<string, unknown> = {};
        if (filters.status) {
            filter.status = filters.status;
        }
        if (filters.facilityId) {
            filter.facilityId = new Types.ObjectId(filters.facilityId);
        }
        if (filters.requester) {
            filter.requesterName = new RegExp(filters.requester, "i");
        }
        if (filters.purpose) {
            filter.purpose = new RegExp(filters.purpose, "i");
        }
        if (filters.from || filters.to) {
            const fromDate = filters.from ? new Date(filters.from) : undefined;
            const toDate = filters.to ? new Date(filters.to) : undefined;
            if (fromDate) {
                filter.endTime = { ...(filter.endTime as object), $gt: fromDate };
            }
            if (toDate) {
                filter.startTime = { ...(filter.startTime as object), $lt: toDate };
            }
        }
        return this.bookingModel.find(filter).sort({ startTime: 1 });
    }

    async findPublicTimeline(date: string, from?: string, to?: string) {
        const rangeStart = from ? new Date(`${from}T00:00:00`) : new Date(`${date}T00:00:00`);
        const rangeEnd = to ? new Date(`${to}T23:59:59.999`) : new Date(`${date}T23:59:59.999`);
        if (Number.isNaN(rangeStart.getTime()) || Number.isNaN(rangeEnd.getTime()) || rangeStart > rangeEnd) {
            throw new BadRequestException("NgĂ y xem lá»‹ch khĂ´ng há»£p lá»‡");
        }

        const [bookings, maintenanceItems] = await Promise.all([
            this.bookingModel
                .find({
                    status: { $in: ["pending", "approved"] },
                    startTime: { $lt: rangeEnd },
                    endTime: { $gt: rangeStart },
                })
                .select("facilityId requesterName purpose courtName requestType phone startTime endTime status notes")
                .sort({ startTime: 1 })
                .lean(),
            this.maintenanceModel
                .find({
                    status: { $in: ["scheduled", "in_progress"] },
                    startTime: { $lt: rangeEnd },
                    endTime: { $gt: rangeStart },
                })
                .select("facilityId title startTime endTime status")
                .sort({ startTime: 1 })
                .lean(),
        ]);

        const maintenanceEvents = await Promise.all(
            maintenanceItems.map(async (item) => {
                let affectedFacilityIds = [item.facilityId.toString()];
                try {
                    const context = await this.getFacilityConflictContext(item.facilityId.toString());
                    affectedFacilityIds = context.allIds.map((id) => id.toString());
                } catch {
                    // Giữ sân gốc nếu quan hệ sân cha/con đã thay đổi.
                }
                return {
                    ...item,
                    eventType: "maintenance",
                    affectedFacilityIds,
                };
            })
        );

        return [
            ...bookings.map((booking) => ({ ...booking, eventType: "booking" })),
            ...maintenanceEvents,
        ].sort((first, second) => new Date(first.startTime).getTime() - new Date(second.startTime).getTime());
    }

    async findMine(userId?: string) {
        if (!userId) {
            return [];
        }
        return this.bookingModel
            .find({ createdBy: new Types.ObjectId(userId) })
            .populate("facilityId", "name type zone address pricePerHour imageUrl capacity status courtType parentFacilityId childFacilityIds")
            .sort({ createdAt: -1, startTime: -1 });
    }

    async findOne(id: string) {
        const booking = await this.bookingModel.findById(id);
        if (!booking) {
            throw new NotFoundException("Không tìm thấy lịch đặt");
        }
        return booking;
    }

    async updateDetails(id: string, dto: UpdateBookingDetailsDto) {
        const booking = await this.bookingModel.findById(id);
        if (!booking) {
            throw new NotFoundException("Không tìm thấy lịch đặt");
        }
        const nextFacilityId = dto.facilityId || booking.facilityId.toString();
        const nextStart = dto.startTime || booking.startTime;
        const nextEnd = dto.endTime || booking.endTime;
        const nextCourtMode = {
            requestType: dto.requestType ?? booking.requestType,
            purpose: dto.purpose ?? booking.purpose,
            notes: dto.notes ?? booking.notes,
        };
        this.ensureValidTimeRange(nextStart, nextEnd);
        this.ensureNotInPast(nextStart);
        await this.ensureAccountHasNoOverlappingBooking(booking.createdBy, nextStart, nextEnd, booking.id);
        await this.ensureNoConflicts(nextFacilityId, nextStart, nextEnd, booking.id, ["pending", "approved"], nextCourtMode);
        return this.bookingModel.findByIdAndUpdate(
            id,
            {
                ...dto,
                facilityId: new Types.ObjectId(nextFacilityId),
                startTime: nextStart,
                endTime: nextEnd,
            },
            { new: true }
        );
    }

    async updatePayment(id: string, dto: UpdateBookingPaymentDto) {
        const booking = await this.bookingModel.findById(id);
        if (!booking) {
            throw new NotFoundException("Không tìm thấy lịch đặt");
        }

        const receivedAmount = dto.paidAmount ?? booking.paidAmount ?? 0;
        if (
            dto.paymentStatus === "paid" &&
            (booking.paymentAmount || 0) > 0 &&
            receivedAmount < (booking.paymentAmount || 0)
        ) {
            throw new BadRequestException("Số tiền đã nhận phải bằng hoặc lớn hơn số tiền cần thanh toán.");
        }

        booking.paymentStatus = dto.paymentStatus;
        booking.paidAmount =
            dto.paymentStatus === "paid" && receivedAmount <= 0
                ? booking.paymentAmount || 0
                : receivedAmount;
        booking.paymentTransactionId = dto.paymentTransactionId?.trim() || undefined;
        booking.paymentNote = dto.paymentNote?.trim() || undefined;
        booking.paidAt = dto.paymentStatus === "paid" ? booking.paidAt || new Date() : undefined;

        await booking.save();
        return booking;
    }

    async updateStatus(id: string, dto: UpdateBookingDto) {
        if (dto.status === "approved") {
            const booking = await this.bookingModel.findById(id);
            if (!booking) {
                throw new NotFoundException("Không tìm thấy lịch đặt");
            }
            this.ensureWithinApprovalWindow(booking.startTime, booking.endTime);
            await this.ensureNoConflicts(
                booking.facilityId.toString(),
                booking.startTime,
                booking.endTime,
                booking.id,
                ["approved"],
                booking
            );
        }
        const booking = await this.bookingModel.findByIdAndUpdate(
            id,
            { status: dto.status, notes: dto.notes },
            { new: true }
        );
        if (!booking) {
            throw new NotFoundException("Không tìm thấy lịch đặt");
        }
        if (dto.status === "approved") {
            await this.rejectPendingConflictingBookings(
                booking.facilityId.toString(),
                booking.startTime,
                booking.endTime,
                booking.id,
                booking
            );
        }
        return booking;
    }

    async pairMatchingBookings(
        firstBookingId: string,
        secondBookingId: string,
        destinationFacilityId: string,
        pairedBy?: string
    ) {
        if (firstBookingId === secondBookingId) {
            throw new BadRequestException("Vui lòng chọn hai phiếu sân ghép khác nhau.");
        }

        const [firstBooking, secondBooking] = await Promise.all([
            this.bookingModel.findById(firstBookingId),
            this.bookingModel.findById(secondBookingId),
        ]);
        if (!firstBooking || !secondBooking) {
            throw new NotFoundException("Không tìm thấy đủ hai phiếu sân ghép cần ghép.");
        }
        if (!this.isMatchingCourtRequest(firstBooking) || !this.isMatchingCourtRequest(secondBooking)) {
            throw new BadRequestException("Chỉ có thể ghép các phiếu yêu cầu Sân ghép.");
        }
        if (firstBooking.pairedBookingId || secondBooking.pairedBookingId) {
            throw new BadRequestException("Một trong hai phiếu đã được ghép với đội khác.");
        }

        const firstFacilityId = firstBooking.facilityId.toString();
        const secondFacilityId = secondBooking.facilityId.toString();
        if (![firstFacilityId, secondFacilityId].includes(destinationFacilityId)) {
            throw new BadRequestException("Sân đích phải là một trong hai sân mà các đội đã đặt.");
        }

        const [firstFacility, secondFacility, destinationFacility] = await Promise.all([
            this.facilityModel.findById(firstFacilityId).lean(),
            this.facilityModel.findById(secondFacilityId).lean(),
            this.facilityModel.findById(destinationFacilityId).lean(),
        ]);
        if (!firstFacility || !secondFacility || !destinationFacility) {
            throw new NotFoundException("Không tìm thấy đầy đủ thông tin sân để thực hiện ghép.");
        }

        if (firstFacilityId !== secondFacilityId) {
            const firstParentId = firstFacility.parentFacilityId?.toString() || "";
            const secondParentId = secondFacility.parentFacilityId?.toString() || "";
            const sameParent = firstParentId && firstParentId === secondParentId;
            const sameType = this.normalizeText(firstFacility.type) === this.normalizeText(secondFacility.type);
            const sameCourtType =
                this.normalizeText(firstFacility.courtType) === this.normalizeText(secondFacility.courtType);

            if (!sameParent || !sameType || !sameCourtType) {
                throw new BadRequestException(
                    "Chỉ có thể chủ động ghép hai sân con cùng loại và thuộc cùng một cụm sân."
                );
            }
        }
        if (
            firstBooking.startTime.getTime() !== secondBooking.startTime.getTime() ||
            firstBooking.endTime.getTime() !== secondBooking.endTime.getTime()
        ) {
            throw new BadRequestException("Hai phiếu sân ghép phải cùng khung giờ.");
        }
        if (["rejected", "cancelled"].includes(firstBooking.status) || ["rejected", "cancelled"].includes(secondBooking.status)) {
            throw new BadRequestException("Không thể ghép phiếu đã bị từ chối hoặc đã hủy.");
        }

        this.ensureWithinApprovalWindow(firstBooking.startTime, firstBooking.endTime);
        this.ensureWithinApprovalWindow(secondBooking.startTime, secondBooking.endTime);

        const unexpectedBooking = await this.bookingModel.findOne({
            _id: { $nin: [firstBooking._id, secondBooking._id] },
            facilityId: {
                $in: [
                    new Types.ObjectId(firstFacilityId),
                    new Types.ObjectId(secondFacilityId),
                ],
            },
            status: { $in: ["pending", "approved"] },
            startTime: { $lt: firstBooking.endTime },
            endTime: { $gt: firstBooking.startTime },
        });
        if (unexpectedBooking) {
            throw new BadRequestException(
                "Một trong hai sân đã phát sinh thêm đội trong khung giờ này. Vui lòng làm mới trước khi ghép."
            );
        }

        await this.ensureNoConflicts(
            destinationFacilityId,
            firstBooking.startTime,
            firstBooking.endTime,
            firstFacilityId === destinationFacilityId ? firstBooking.id : secondBooking.id,
            ["pending", "approved"],
            firstBooking
        );

        const pairNote = [
            "Trạng thái sân ghép: Đã ghép chủ động.",
            `Đội 1: ${firstBooking.requesterName}`,
            `Đội 2: ${secondBooking.requesterName}`,
            `Sân ban đầu: ${firstFacility.name} - ${secondFacility.name}`,
            `Sân sử dụng: ${destinationFacility.name}`,
            `Mã phiếu ghép: ${firstBooking.id} - ${secondBooking.id}`,
        ].join("\n");
        const appendPairNote = (notes?: string) => [notes, pairNote].filter(Boolean).join("\n");
        const pairedAt = new Date();
        const pairedById = pairedBy && Types.ObjectId.isValid(pairedBy)
            ? new Types.ObjectId(pairedBy)
            : undefined;

        const pairResult = await this.bookingModel.bulkWrite([
            {
                updateOne: {
                    filter: { _id: firstBooking._id, pairedBookingId: { $exists: false } },
                    update: {
                        $set: {
                            facilityId: new Types.ObjectId(destinationFacilityId),
                            courtName: destinationFacility.name,
                            status: "approved",
                            notes: appendPairNote(firstBooking.notes),
                            pairedBookingId: secondBooking._id,
                            originalFacilityId: firstBooking.facilityId,
                            pairedAt,
                            ...(pairedById ? { pairedBy: pairedById } : {}),
                        },
                    },
                },
            },
            {
                updateOne: {
                    filter: { _id: secondBooking._id, pairedBookingId: { $exists: false } },
                    update: {
                        $set: {
                            facilityId: new Types.ObjectId(destinationFacilityId),
                            courtName: destinationFacility.name,
                            status: "approved",
                            notes: appendPairNote(secondBooking.notes),
                            pairedBookingId: firstBooking._id,
                            originalFacilityId: secondBooking.facilityId,
                            pairedAt,
                            ...(pairedById ? { pairedBy: pairedById } : {}),
                        },
                    },
                },
            },
        ]);
        if (pairResult.modifiedCount !== 2) {
            throw new BadRequestException("Phiếu vừa được thay đổi hoặc đã ghép. Vui lòng làm mới và thử lại.");
        }

        await this.rejectPendingConflictingBookings(
            destinationFacilityId,
            firstBooking.startTime,
            firstBooking.endTime,
            firstBooking.id,
            firstBooking
        );

        return {
            message: `Đã ghép hai đội về ${destinationFacility.name} và giải phóng sân còn lại.`,
            bookingIds: [firstBooking.id, secondBooking.id],
            destinationFacilityId,
            destinationFacilityName: destinationFacility.name,
        };
    }

    async remove(id: string) {
        const booking = await this.bookingModel.findByIdAndUpdate(
            id,
            { status: "cancelled" },
            { new: true }
        );
        if (!booking) {
            throw new NotFoundException("Không tìm thấy lịch đặt");
        }
        return booking;
    }
}
