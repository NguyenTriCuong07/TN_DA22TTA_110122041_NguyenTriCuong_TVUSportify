import { Body, Controller, Delete, Get, Headers, Param, Patch, Post, Query, Req, UseGuards } from "@nestjs/common";
import { Roles } from "../common/decorators/roles.decorator";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { CreateBookingDto } from "./dto/create-booking.dto";
import { PairMatchingBookingsDto } from "./dto/pair-matching-bookings.dto";
import { UpdateBookingDetailsDto } from "./dto/update-booking-details.dto";
import { UpdateBookingPaymentDto } from "./dto/update-booking-payment.dto";
import { UpdateBookingDto } from "./dto/update-booking.dto";
import { BookingsService } from "./bookings.service";

@Controller("bookings")
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookingsController {
    constructor(private readonly bookingsService: BookingsService) { }

    @Get()
    @Roles("admin", "manager")
    findAll(
        @Query("status") status?: string,
        @Query("facilityId") facilityId?: string,
        @Query("requester") requester?: string,
        @Query("purpose") purpose?: string,
        @Query("from") from?: string,
        @Query("to") to?: string
    ) {
        return this.bookingsService.findAll({ status, facilityId, requester, purpose, from, to });
    }

    @Get("me/history")
    @Roles("requester")
    findMine(@Req() request: { user?: { sub?: string } }) {
        return this.bookingsService.findMine(request.user?.sub);
    }

    @Get("availability/check")
    @Roles("admin", "manager", "requester")
    checkAvailability(
        @Query("facilityId") facilityId: string,
        @Query("startTime") startTime: string,
        @Query("endTime") endTime: string,
        @Query("requestType") requestType?: string
    ) {
        return this.bookingsService.checkAvailability(facilityId, new Date(startTime), new Date(endTime), requestType);
    }

    @Get(":id")
    @Roles("admin", "manager")
    findOne(@Param("id") id: string) {
        return this.bookingsService.findOne(id);
    }

    @Post()
    @Roles("admin", "manager", "requester")
    create(@Body() dto: CreateBookingDto, @Req() request: { user?: { sub?: string } }) {
        return this.bookingsService.create(dto, request.user?.sub);
    }

    @Patch(":id/status")
    @Roles("admin", "manager")
    updateStatus(@Param("id") id: string, @Body() dto: UpdateBookingDto) {
        return this.bookingsService.updateStatus(id, dto);
    }

    @Patch(":id/payment")
    @Roles("admin", "manager")
    updatePayment(@Param("id") id: string, @Body() dto: UpdateBookingPaymentDto) {
        return this.bookingsService.updatePayment(id, dto);
    }

    @Patch("matching/pair")
    @Roles("admin", "manager")
    pairMatchingBookings(
        @Body() dto: PairMatchingBookingsDto,
        @Req() request: { user?: { sub?: string } }
    ) {
        return this.bookingsService.pairMatchingBookings(
            dto.firstBookingId,
            dto.secondBookingId,
            dto.destinationFacilityId,
            request.user?.sub
        );
    }

    @Patch(":id")
    @Roles("admin", "manager")
    updateDetails(@Param("id") id: string, @Body() dto: UpdateBookingDetailsDto) {
        return this.bookingsService.updateDetails(id, dto);
    }

    @Delete(":id")
    @Roles("admin")
    remove(@Param("id") id: string) {
        return this.bookingsService.remove(id);
    }
}

@Controller("public/bookings")
export class PublicBookingsController {
    constructor(private readonly bookingsService: BookingsService) { }

    @Get("timeline")
    findTimeline(@Query("date") date: string, @Query("from") from?: string, @Query("to") to?: string) {
        return this.bookingsService.findPublicTimeline(date, from, to);
    }

    @Get("availability")
    checkAvailability(
        @Query("facilityId") facilityId: string,
        @Query("startTime") startTime: string,
        @Query("endTime") endTime: string,
        @Query("requestType") requestType?: string
    ) {
        return this.bookingsService.checkAvailability(facilityId, new Date(startTime), new Date(endTime), requestType);
    }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles("requester")
    create(@Body() dto: CreateBookingDto, @Req() request: { user?: { sub?: string } }) {
        return this.bookingsService.create(dto, request.user?.sub);
    }

    @Get(":id/payment")
    findPaymentInfo(@Param("id") id: string, @Query("phone") phone?: string) {
        return this.bookingsService.findPublicPaymentInfo(id, phone);
    }

    @Post(":id/payment/check")
    checkPayment(@Param("id") id: string, @Query("phone") phone?: string) {
        return this.bookingsService.checkBankTransferPayment(id, phone);
    }
}

@Controller("webhooks/sepay")
export class SepayWebhookController {
    constructor(private readonly bookingsService: BookingsService) { }

    @Post()
    confirmPayment(@Body() payload: Record<string, unknown>, @Headers("authorization") authorization?: string) {
        this.bookingsService.validateSepayWebhookAuth(authorization);
        return this.bookingsService.confirmBankTransfer(payload);
    }
}
