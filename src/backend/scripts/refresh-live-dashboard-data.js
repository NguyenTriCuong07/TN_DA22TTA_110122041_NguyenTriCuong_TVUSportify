/**
 * Bổ sung dữ liệu thật cho Dashboard mà không xóa dữ liệu người dùng.
 *
 * Tạo/cập nhật: node scripts/refresh-live-dashboard-data.js --apply
 * Xóa dữ liệu do script tạo: node scripts/refresh-live-dashboard-data.js --cleanup
 * Script chỉ thay thế các bản ghi do chính script này tạo.
 */

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");

const SEED_TAG = "TVU_DASHBOARD_LIVE_V1";

function readMongoUri() {
    const envPath = path.join(__dirname, "..", ".env");
    const content = fs.readFileSync(envPath, "utf8").replace(/^\uFEFF/, "");
    const line = content
        .split(/\r?\n/)
        .map((item) => item.trim())
        .find((item) => item.startsWith("MONGO_URI="));

    if (!line) {
        throw new Error("Không tìm thấy MONGO_URI trong src/backend/.env");
    }
    return line.slice("MONGO_URI=".length).trim();
}

function localDate(year, month, day, hour = 8) {
    return new Date(year, month, day, hour, 0, 0, 0);
}

function addHours(value, hours) {
    return new Date(value.getTime() + hours * 60 * 60 * 1000);
}

function previousMonth(year, month) {
    return month === 0 ? { year: year - 1, month: 11 } : { year, month: month - 1 };
}

async function main() {
    const cleanupOnly = process.argv.includes("--cleanup");
    if (!process.argv.includes("--apply") && !cleanupOnly) {
        throw new Error("Thêm cờ --apply để cập nhật hoặc --cleanup để xóa dữ liệu do script tạo.");
    }

    const uri = readMongoUri();
    const parsedUri = new URL(uri);
    console.log(`Đang cập nhật MongoDB ${parsedUri.hostname}/${parsedUri.pathname.slice(1)}...`);

    await mongoose.connect(uri, { serverSelectionTimeoutMS: 20000 });
    const db = mongoose.connection.db;
    const facilitiesCollection = db.collection("facilities");
    const bookingsCollection = db.collection("bookings");
    const maintenanceCollection = db.collection("maintenances");
    const revenueCollection = db.collection("revenues");

    if (cleanupOnly) {
        const session = await mongoose.startSession();
        let deletedBookings = 0;
        let deletedMaintenance = 0;
        let deletedRevenue = 0;
        try {
            await session.withTransaction(async () => {
                const bookingResult = await bookingsCollection.deleteMany(
                    { paymentTransactionId: { $regex: `^${SEED_TAG}_` } },
                    { session }
                );
                const maintenanceResult = await maintenanceCollection.deleteMany(
                    { notes: { $regex: `^${SEED_TAG}` } },
                    { session }
                );
                const revenueResult = await revenueCollection.deleteMany(
                    { note: { $regex: `^${SEED_TAG}` } },
                    { session }
                );
                deletedBookings = bookingResult.deletedCount;
                deletedMaintenance = maintenanceResult.deletedCount;
                deletedRevenue = revenueResult.deletedCount;
            });
        } finally {
            await session.endSession();
        }
        console.log(
            `Đã xóa ${deletedBookings} phiếu, ${deletedMaintenance} lịch bảo trì và ${deletedRevenue} khoản doanh thu mẫu.`
        );
        return;
    }

    const facilities = await facilitiesCollection
        .find({ status: { $ne: "inactive" }, pricePerHour: { $gt: 0 } })
        .sort({ name: 1 })
        .toArray();

    if (!facilities.length) {
        throw new Error("Database chưa có sân hoạt động có giá thuê.");
    }

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const today = now.getDate();
    const previous = previousMonth(year, month);
    const customers = [
        "Nguyễn Văn Minh",
        "Trần Thị Hương",
        "Lê Hoàng Phúc",
        "Phạm Quốc Đạt",
        "Võ Minh Tuấn",
        "Huỳnh Thị Ngọc",
    ];
    const purposes = ["Tập luyện", "Giao hữu", "Sinh hoạt câu lạc bộ", "Thi đấu nội bộ"];
    const bookings = [];

    function addBooking({ facility, customerIndex, purposeIndex, start, duration = 1, status, paid }) {
        const amount = Number(facility.pricePerHour || 0) * duration;
        bookings.push({
            facilityId: facility._id,
            requesterName: customers[customerIndex % customers.length],
            purpose: purposes[purposeIndex % purposes.length],
            courtName: facility.name,
            requestType: "Sân nguyên",
            phone: `090000${String(customerIndex + 1).padStart(4, "0")}`,
            email: `dashboard${customerIndex + 1}@tvu.edu.vn`,
            paymentMethod: paid ? "bank_transfer" : "cash",
            paymentStatus: paid ? "paid" : "unpaid",
            paymentAmount: amount,
            paidAmount: paid ? amount : 0,
            paidAt: paid ? new Date(start.getTime() - 60 * 60 * 1000) : null,
            paymentTransactionId: `${SEED_TAG}_${bookings.length + 1}`,
            startTime: start,
            endTime: addHours(start, duration),
            status,
            notes: `${SEED_TAG} | Dữ liệu thống kê Dashboard`,
            createdAt: new Date(start.getTime() - 24 * 60 * 60 * 1000),
            updatedAt: now,
        });
    }

    // Dữ liệu tháng trước để các thẻ so sánh có số liệu nền.
    for (let index = 0; index < 18; index += 1) {
        const facility = facilities[index % facilities.length];
        const day = 2 + (index % 24);
        addBooking({
            facility,
            customerIndex: index,
            purposeIndex: index,
            start: localDate(previous.year, previous.month, day, 7 + (index % 12)),
            duration: 1 + (index % 2),
            status: index % 6 === 0 ? "cancelled" : "approved",
            paid: index % 6 !== 0,
        });
    }

    // Dữ liệu tháng hiện tại, trải đều đến hôm nay cho biểu đồ tuần và báo cáo.
    const currentCount = Math.max(18, today * 3);
    for (let index = 0; index < currentCount; index += 1) {
        const facility = facilities[index % facilities.length];
        const day = 1 + (index % Math.max(today, 1));
        const statusCycle = ["approved", "approved", "pending", "approved", "rejected", "cancelled"];
        const status = statusCycle[index % statusCycle.length];
        addBooking({
            facility,
            customerIndex: index + 20,
            purposeIndex: index + 1,
            start: localDate(year, month, day, 6 + (index % 14)),
            duration: 1 + (index % 2),
            status,
            paid: status === "approved" && index % 4 !== 1,
        });
    }

    const maintenance = [
        {
            facilityId: facilities[0]._id,
            title: "Bảo trì mặt sân định kỳ",
            startTime: localDate(year, month, Math.min(2, today), 8),
            endTime: localDate(year, month, Math.min(2, today), 12),
            status: "done",
            cost: 850000,
            notes: `${SEED_TAG} | Kiểm tra và vệ sinh mặt sân`,
            createdAt: now,
            updatedAt: now,
        },
        {
            facilityId: facilities[Math.min(1, facilities.length - 1)]._id,
            title: "Kiểm tra hệ thống chiếu sáng",
            startTime: localDate(year, month, Math.min(4, today), 8),
            endTime: localDate(year, month, Math.min(4, today), 11),
            status: "done",
            cost: 1200000,
            notes: `${SEED_TAG} | Thay bóng và kiểm tra đường điện`,
            createdAt: now,
            updatedAt: now,
        },
    ];

    const revenue = bookings
        .filter((item) => item.paymentStatus === "paid")
        .map((item) => ({
            category: `Cho thuê ${item.courtName}`,
            amount: item.paidAmount,
            occurredAt: item.paidAt || item.startTime,
            note: `${SEED_TAG} | Doanh thu từ phiếu đặt sân`,
            createdAt: now,
            updatedAt: now,
        }));

    const session = await mongoose.startSession();
    try {
        await session.withTransaction(async () => {
            await bookingsCollection.deleteMany({ paymentTransactionId: { $regex: `^${SEED_TAG}_` } }, { session });
            await maintenanceCollection.deleteMany({ notes: { $regex: `^${SEED_TAG}` } }, { session });
            await revenueCollection.deleteMany({ note: { $regex: `^${SEED_TAG}` } }, { session });
            await bookingsCollection.insertMany(bookings, { session });
            await maintenanceCollection.insertMany(maintenance, { session });
            await revenueCollection.insertMany(revenue, { session });
        });
    } finally {
        await session.endSession();
    }

    const currentBookings = bookings.filter(
        (item) => item.startTime.getFullYear() === year && item.startTime.getMonth() === month
    );
    const currentRevenue = currentBookings.reduce((sum, item) => sum + Number(item.paidAmount || 0), 0);
    console.log(`Đã cập nhật ${bookings.length} phiếu, ${maintenance.length} lịch bảo trì, ${revenue.length} khoản doanh thu.`);
    console.log(`Tháng hiện tại: ${currentBookings.length} phiếu, doanh thu ${currentRevenue.toLocaleString("vi-VN")} VND.`);
}

main()
    .catch((error) => {
        console.error(`Cập nhật thất bại: ${error.message}`);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.disconnect();
    });
