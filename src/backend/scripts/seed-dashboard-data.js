/**
 * Script tạo dữ liệu thật cho Dashboard TVU Sportify
 * Chạy: node scripts/seed-dashboard-data.js
 *
 * Dữ liệu bao gồm:
 * - Bookings đa dạng trạng thái (pending, approved, rejected, cancelled)
 * - Thanh toán (paid/unpaid) với doanh thu thực tế
 * - Bảo trì (maintenance) với chi phí
 * - Revenue records
 */

const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

// Đọc .env thủ công
const envPath = path.join(__dirname, "..", ".env");
const envContent = fs.readFileSync(envPath, "utf-8");
const envVars = {};
envContent.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#")) {
        const eqIndex = trimmed.indexOf("=");
        if (eqIndex > 0) {
            envVars[trimmed.slice(0, eqIndex)] = trimmed.slice(eqIndex + 1);
        }
    }
});

const MONGO_URI = envVars.MONGO_URI;

// ============= SCHEMAS =============

const facilitySchema = new mongoose.Schema(
    {
        name: String,
        zone: String,
        address: String,
        type: String,
        capacity: Number,
        pricePerHour: Number,
        imageUrl: String,
        status: String,
        courtType: String,
        parentFacilityId: mongoose.Types.ObjectId,
        childFacilityIds: [mongoose.Types.ObjectId],
    },
    { timestamps: true }
);

const bookingSchema = new mongoose.Schema(
    {
        facilityId: { type: mongoose.Types.ObjectId, ref: "Facility" },
        requesterName: String,
        purpose: String,
        courtName: String,
        requestType: String,
        phone: String,
        email: String,
        paymentMethod: String,
        paymentStatus: { type: String, default: "unpaid" },
        paymentCode: String,
        paymentAmount: Number,
        paidAmount: Number,
        paidAt: Date,
        paymentTransactionId: String,
        paymentNote: String,
        promoCode: String,
        startTime: Date,
        endTime: Date,
        status: { type: String, default: "pending" },
        notes: String,
        createdBy: mongoose.Types.ObjectId,
        pairedBookingId: mongoose.Types.ObjectId,
        originalFacilityId: mongoose.Types.ObjectId,
        pairedAt: Date,
        pairedBy: mongoose.Types.ObjectId,
    },
    { timestamps: true }
);

const maintenanceSchema = new mongoose.Schema(
    {
        facilityId: { type: mongoose.Types.ObjectId, ref: "Facility" },
        title: String,
        startTime: Date,
        endTime: Date,
        status: { type: String, default: "scheduled" },
        cost: { type: Number, default: 0 },
        notes: String,
    },
    { timestamps: true }
);

const revenueSchema = new mongoose.Schema(
    {
        category: String,
        amount: Number,
        occurredAt: Date,
        note: String,
    },
    { timestamps: true }
);

const Facility = mongoose.model("Facility", facilitySchema, "facilities");
const Booking = mongoose.model("Booking", bookingSchema, "bookings");
const Maintenance = mongoose.model("Maintenance", maintenanceSchema, "maintenances");
const Revenue = mongoose.model("Revenue", revenueSchema, "revenues");

// ============= HELPERS =============

function makeTime(dayOffset, hour, durationHours) {
    const start = new Date();
    start.setDate(start.getDate() + dayOffset);
    start.setHours(hour, 0, 0, 0);
    const end = new Date(start);
    end.setHours(end.getHours() + durationHours);
    return { start, end };
}

function randomPhone() {
    const prefixes = ["0901", "0912", "0938", "0985", "0377", "0356", "0868", "0839"];
    return prefixes[Math.floor(Math.random() * prefixes.length)] + Math.floor(100000 + Math.random() * 900000);
}

// ============= MAIN =============

async function main() {
    console.log("🔌 Đang kết nối MongoDB...");
    await mongoose.connect(MONGO_URI);
    console.log("✅ Kết nối thành công!");

    // Lấy danh sách facilities hiện có
    const facilities = await Facility.find({}).lean();
    if (facilities.length === 0) {
        console.log("❌ Chưa có sân nào trong database. Vui lòng chạy seed facilities trước.");
        await mongoose.disconnect();
        return;
    }

    console.log(`📋 Tìm thấy ${facilities.length} sân thể thao`);
    facilities.forEach((f) => console.log(`   - ${f.name} (${f.pricePerHour?.toLocaleString()} VND/giờ)`));

    // Xóa dữ liệu cũ
    console.log("\n🗑️  Xóa dữ liệu bookings, maintenance, revenue cũ...");
    await Booking.deleteMany({});
    await Maintenance.deleteMany({});
    await Revenue.deleteMany({});
    console.log("✅ Đã xóa dữ liệu cũ");

    // ============= TẠO BOOKINGS =============
    console.log("\n📝 Đang tạo bookings...");

    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();
    const today = now.getDate();

    // Danh sách khách hàng thật
    const customers = [
        { name: "Nguyễn Văn Minh", phone: "0901234567", email: "minh.nv@tvu.edu.vn" },
        { name: "Trần Thị Hương", phone: "0912345678", email: "huong.tt@tvu.edu.vn" },
        { name: "Lê Hoàng Phúc", phone: "0938456789", email: "phuc.lh@tvu.edu.vn" },
        { name: "Phạm Quốc Đạt", phone: "0985567890", email: "dat.pq@tvu.edu.vn" },
        { name: "Võ Minh Tuấn", phone: "0377678901", email: "tuan.vm@tvu.edu.vn" },
        { name: "Huỳnh Thị Ngọc", phone: "0356789012", email: "ngoc.ht@tvu.edu.vn" },
        { name: "Đặng Thanh Long", phone: "0868890123", email: "long.dt@tvu.edu.vn" },
        { name: "Bùi Anh Khoa", phone: "0839901234", email: "khoa.ba@tvu.edu.vn" },
        { name: "Khoa Giáo dục thể chất", phone: "02943855246", email: "gdtc@tvu.edu.vn" },
        { name: "Đoàn Thanh niên TVU", phone: "02943855247", email: "dtn@tvu.edu.vn" },
        { name: "CLB Bóng đá TVU", phone: "0901111222", email: "clbbongda@tvu.edu.vn" },
        { name: "CLB Cầu lông TVU", phone: "0901222333", email: "clbcaulong@tvu.edu.vn" },
        { name: "Nguyễn Trí Cường", phone: "0703250703", email: "cuong.nt@tvu.edu.vn" },
        { name: "Trần Minh Khôi", phone: "0912456789", email: "khoi.tm@tvu.edu.vn" },
        { name: "Lý Hoàng Nam", phone: "0938567890", email: "nam.lh@tvu.edu.vn" },
    ];

    const purposes = [
        "Tập luyện thể thao",
        "Giải đấu liên khoa",
        "Giao hữu",
        "Tập huấn đội tuyển",
        "Thuê sân cá nhân",
        "Hoạt động Đoàn - Hội",
        "Giải thể thao sinh viên",
        "Tập luyện CLB",
        "Thi đấu giao lưu",
        "Sự kiện thể thao",
    ];

    const bookingsToCreate = [];

    // --- Tháng trước (tháng 6/2026) - dữ liệu so sánh ---
    const lastMonth = thisMonth - 1;
    const lastMonthYear = lastMonth < 0 ? thisYear - 1 : thisYear;
    const actualLastMonth = lastMonth < 0 ? 11 : lastMonth;

    for (let day = 1; day <= 28; day++) {
        // 2-4 bookings mỗi ngày trong tháng trước
        const bookingsPerDay = 2 + Math.floor(Math.random() * 3);
        for (let j = 0; j < bookingsPerDay; j++) {
            const facility = facilities[Math.floor(Math.random() * facilities.length)];
            const customer = customers[Math.floor(Math.random() * customers.length)];
            const purpose = purposes[Math.floor(Math.random() * purposes.length)];
            const hour = 6 + Math.floor(Math.random() * 14); // 6h - 20h
            const duration = 1 + Math.floor(Math.random() * 3); // 1-3 giờ

            const startTime = new Date(lastMonthYear, actualLastMonth, day, hour, 0, 0);
            const endTime = new Date(startTime);
            endTime.setHours(endTime.getHours() + duration);

            // 60% approved, 15% pending, 10% rejected, 15% cancelled
            const statusRoll = Math.random();
            let status, paymentStatus, paidAmount;
            if (statusRoll < 0.60) {
                status = "approved";
                // 80% đã thanh toán
                if (Math.random() < 0.80) {
                    paymentStatus = "paid";
                    paidAmount = facility.pricePerHour * duration;
                } else {
                    paymentStatus = "unpaid";
                    paidAmount = 0;
                }
            } else if (statusRoll < 0.75) {
                status = "pending";
                paymentStatus = "unpaid";
                paidAmount = 0;
            } else if (statusRoll < 0.85) {
                status = "rejected";
                paymentStatus = "unpaid";
                paidAmount = 0;
            } else {
                status = "cancelled";
                paymentStatus = "unpaid";
                paidAmount = 0;
            }

            bookingsToCreate.push({
                facilityId: facility._id,
                requesterName: customer.name,
                purpose,
                phone: customer.phone,
                email: customer.email,
                courtName: facility.name,
                requestType: "external",
                paymentMethod: paymentStatus === "paid" ? "bank_transfer" : undefined,
                paymentStatus,
                paymentAmount: facility.pricePerHour * duration,
                paidAmount,
                paidAt: paymentStatus === "paid" ? new Date(startTime.getTime() - 3600000) : undefined,
                startTime,
                endTime,
                status,
                notes: `Đặt sân ${facility.name} - ${purpose}`,
                createdAt: new Date(startTime.getTime() - 86400000),
            });
        }
    }

    // --- Tháng này (tháng 7/2026) ---
    for (let day = 1; day <= today; day++) {
        // 3-6 bookings mỗi ngày trong tháng này
        const bookingsPerDay = 3 + Math.floor(Math.random() * 4);
        for (let j = 0; j < bookingsPerDay; j++) {
            const facility = facilities[Math.floor(Math.random() * facilities.length)];
            const customer = customers[Math.floor(Math.random() * customers.length)];
            const purpose = purposes[Math.floor(Math.random() * purposes.length)];
            const hour = 6 + Math.floor(Math.random() * 14);
            const duration = 1 + Math.floor(Math.random() * 3);

            const startTime = new Date(thisYear, thisMonth, day, hour, 0, 0);
            const endTime = new Date(startTime);
            endTime.setHours(endTime.getHours() + duration);

            // Phân bổ trạng thái: 50% approved, 25% pending, 12% rejected, 13% cancelled
            const statusRoll = Math.random();
            let status, paymentStatus, paidAmount;
            if (statusRoll < 0.50) {
                status = "approved";
                if (Math.random() < 0.75) {
                    paymentStatus = "paid";
                    paidAmount = facility.pricePerHour * duration;
                } else {
                    paymentStatus = "unpaid";
                    paidAmount = 0;
                }
            } else if (statusRoll < 0.75) {
                status = "pending";
                paymentStatus = "unpaid";
                paidAmount = 0;
            } else if (statusRoll < 0.87) {
                status = "rejected";
                paymentStatus = "unpaid";
                paidAmount = 0;
            } else {
                status = "cancelled";
                paymentStatus = "unpaid";
                paidAmount = 0;
            }

            bookingsToCreate.push({
                facilityId: facility._id,
                requesterName: customer.name,
                purpose,
                phone: customer.phone,
                email: customer.email,
                courtName: facility.name,
                requestType: "external",
                paymentMethod: paymentStatus === "paid" ? "bank_transfer" : undefined,
                paymentStatus,
                paymentAmount: facility.pricePerHour * duration,
                paidAmount,
                paidAt: paymentStatus === "paid" ? new Date(startTime.getTime() - 3600000) : undefined,
                startTime,
                endTime,
                status,
                notes: `Đặt sân ${facility.name} - ${purpose}`,
                createdAt: new Date(startTime.getTime() - 86400000),
            });
        }
    }

    // Thêm booking cho những ngày tới (pending/approved)
    for (let dayOffset = 1; dayOffset <= 5; dayOffset++) {
        const futureDay = today + dayOffset;
        if (futureDay > 31) break;
        const bookingsPerDay = 2 + Math.floor(Math.random() * 3);
        for (let j = 0; j < bookingsPerDay; j++) {
            const facility = facilities[Math.floor(Math.random() * facilities.length)];
            const customer = customers[Math.floor(Math.random() * customers.length)];
            const purpose = purposes[Math.floor(Math.random() * purposes.length)];
            const hour = 6 + Math.floor(Math.random() * 14);
            const duration = 1 + Math.floor(Math.random() * 3);

            const startTime = new Date(thisYear, thisMonth, futureDay, hour, 0, 0);
            const endTime = new Date(startTime);
            endTime.setHours(endTime.getHours() + duration);

            const status = Math.random() < 0.6 ? "pending" : "approved";
            const paymentStatus = status === "approved" && Math.random() < 0.5 ? "paid" : "unpaid";
            const paidAmount = paymentStatus === "paid" ? facility.pricePerHour * duration : 0;

            bookingsToCreate.push({
                facilityId: facility._id,
                requesterName: customer.name,
                purpose,
                phone: customer.phone,
                email: customer.email,
                courtName: facility.name,
                requestType: "external",
                paymentMethod: paymentStatus === "paid" ? "bank_transfer" : undefined,
                paymentStatus,
                paymentAmount: facility.pricePerHour * duration,
                paidAmount,
                paidAt: paymentStatus === "paid" ? new Date() : undefined,
                startTime,
                endTime,
                status,
                notes: `Đặt sân ${facility.name} - ${purpose}`,
                createdAt: new Date(),
            });
        }
    }

    await Booking.insertMany(bookingsToCreate);
    console.log(`✅ Đã tạo ${bookingsToCreate.length} bookings`);

    // Thống kê
    const thisMonthBookings = bookingsToCreate.filter((b) => {
        const d = new Date(b.startTime);
        return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
    });
    const lastMonthBookings = bookingsToCreate.filter((b) => {
        const d = new Date(b.startTime);
        return d.getMonth() === actualLastMonth && d.getFullYear() === lastMonthYear;
    });

    console.log(`   📊 Tháng này: ${thisMonthBookings.length} bookings`);
    console.log(`      - Chờ duyệt: ${thisMonthBookings.filter((b) => b.status === "pending").length}`);
    console.log(`      - Đã duyệt: ${thisMonthBookings.filter((b) => b.status === "approved").length}`);
    console.log(`      - Từ chối: ${thisMonthBookings.filter((b) => b.status === "rejected").length}`);
    console.log(`      - Đã hủy: ${thisMonthBookings.filter((b) => b.status === "cancelled").length}`);
    console.log(`      - Đã thanh toán: ${thisMonthBookings.filter((b) => b.paymentStatus === "paid").length}`);

    const thisMonthRevenue = thisMonthBookings
        .filter((b) => b.paymentStatus === "paid")
        .reduce((sum, b) => sum + (b.paidAmount || 0), 0);
    console.log(`      - Doanh thu: ${thisMonthRevenue.toLocaleString()} VND`);

    console.log(`   📊 Tháng trước: ${lastMonthBookings.length} bookings`);
    const lastMonthRevenue = lastMonthBookings
        .filter((b) => b.paymentStatus === "paid")
        .reduce((sum, b) => sum + (b.paidAmount || 0), 0);
    console.log(`      - Doanh thu: ${lastMonthRevenue.toLocaleString()} VND`);

    // ============= TẠO MAINTENANCE =============
    console.log("\n🔧 Đang tạo dữ liệu bảo trì...");

    const maintenanceData = [];

    // Bảo trì tháng trước
    const maintenanceItems = [
        { title: "Bảo trì mặt sân cỏ nhân tạo", cost: 2500000, notes: "Thay thế phần cỏ nhân tạo bị hư hỏng khu vực giữa sân" },
        { title: "Sửa chữa hệ thống chiếu sáng", cost: 1800000, notes: "Thay thế 4 bóng đèn LED sân bóng rổ" },
        { title: "Bảo trì lưới sân cầu lông", cost: 500000, notes: "Thay lưới mới và kiểm tra cột lưới" },
        { title: "Sơn lại vạch sân bóng chuyền", cost: 800000, notes: "Sơn lại toàn bộ vạch kẻ sân theo tiêu chuẩn" },
        { title: "Kiểm tra an toàn trụ bóng rổ", cost: 350000, notes: "Kiểm tra độ vững chắc, bắt ốc lại" },
        { title: "Bảo trì hệ thống thoát nước sân ngoài trời", cost: 1200000, notes: "Nạo vét, thay thế ống thoát nước" },
        { title: "Thay thế lưới khung thành sân bóng đá", cost: 650000, notes: "Thay lưới mới cho 2 khung thành" },
        { title: "Bảo dưỡng sân pickleball", cost: 900000, notes: "Đánh bóng mặt sân, kiểm tra đường vạch" },
    ];

    // Tháng trước: 3 maintenance
    for (let i = 0; i < 3; i++) {
        const item = maintenanceItems[i];
        const facility = facilities[Math.min(i, facilities.length - 1)];
        const day = 5 + i * 8;

        maintenanceData.push({
            facilityId: facility._id,
            title: item.title,
            startTime: new Date(lastMonthYear, actualLastMonth, day, 8, 0, 0),
            endTime: new Date(lastMonthYear, actualLastMonth, day, 12, 0, 0),
            status: "done",
            cost: item.cost,
            notes: item.notes,
        });
    }

    // Tháng này: 4 maintenance (2 done, 1 in_progress, 1 scheduled)
    for (let i = 3; i < 7; i++) {
        const item = maintenanceItems[i];
        const facilityIdx = (i - 3) % facilities.length;
        const facility = facilities[facilityIdx];
        const day = Math.min(2 + (i - 3) * 2, today);

        let status = "done";
        if (i === 5) status = "in_progress";
        if (i === 6) status = "scheduled";

        maintenanceData.push({
            facilityId: facility._id,
            title: item.title,
            startTime: new Date(thisYear, thisMonth, day, 8, 0, 0),
            endTime: new Date(thisYear, thisMonth, day, 14, 0, 0),
            status,
            cost: item.cost,
            notes: item.notes,
        });
    }

    // Bảo trì tương lai
    maintenanceData.push({
        facilityId: facilities[0]._id,
        title: maintenanceItems[7].title,
        startTime: new Date(thisYear, thisMonth, today + 3, 8, 0, 0),
        endTime: new Date(thisYear, thisMonth, today + 3, 16, 0, 0),
        status: "scheduled",
        cost: maintenanceItems[7].cost,
        notes: maintenanceItems[7].notes,
    });

    await Maintenance.insertMany(maintenanceData);
    console.log(`✅ Đã tạo ${maintenanceData.length} records bảo trì`);

    const thisMonthMaintCost = maintenanceData
        .filter((m) => new Date(m.startTime).getMonth() === thisMonth)
        .reduce((sum, m) => sum + m.cost, 0);
    const lastMonthMaintCost = maintenanceData
        .filter((m) => new Date(m.startTime).getMonth() === actualLastMonth)
        .reduce((sum, m) => sum + m.cost, 0);
    console.log(`   💰 Chi phí bảo trì tháng này: ${thisMonthMaintCost.toLocaleString()} VND`);
    console.log(`   💰 Chi phí bảo trì tháng trước: ${lastMonthMaintCost.toLocaleString()} VND`);

    // ============= TẠO REVENUE =============
    console.log("\n💵 Đang tạo dữ liệu doanh thu...");

    const revenueData = [];
    const revenueCategories = [
        "Cho thuê sân bóng chuyền",
        "Cho thuê sân cầu lông",
        "Cho thuê sân bóng đá nhân tạo",
        "Cho thuê sân pickleball",
        "Cho thuê sân bóng rổ",
        "Dịch vụ tổ chức giải đấu",
        "Bán nước giải khát",
    ];

    // Tháng trước
    for (let day = 1; day <= 28; day += 2) {
        const cat = revenueCategories[Math.floor(Math.random() * revenueCategories.length)];
        const amount = (200000 + Math.floor(Math.random() * 800000));
        revenueData.push({
            category: cat,
            amount,
            occurredAt: new Date(lastMonthYear, actualLastMonth, day),
            note: `Doanh thu ${cat.toLowerCase()} ngày ${day}`,
        });
    }

    // Tháng này
    for (let day = 1; day <= today; day++) {
        const numEntries = 1 + Math.floor(Math.random() * 2);
        for (let j = 0; j < numEntries; j++) {
            const cat = revenueCategories[Math.floor(Math.random() * revenueCategories.length)];
            const amount = (150000 + Math.floor(Math.random() * 1000000));
            revenueData.push({
                category: cat,
                amount,
                occurredAt: new Date(thisYear, thisMonth, day),
                note: `Doanh thu ${cat.toLowerCase()} ngày ${day}/${thisMonth + 1}`,
            });
        }
    }

    await Revenue.insertMany(revenueData);
    console.log(`✅ Đã tạo ${revenueData.length} records doanh thu`);

    // ============= TỔNG KẾT =============
    console.log("\n" + "=".repeat(60));
    console.log("🎉 HOÀN TẤT SEED DỮ LIỆU DASHBOARD!");
    console.log("=".repeat(60));
    console.log(`📋 Tổng bookings: ${bookingsToCreate.length}`);
    console.log(`🔧 Tổng bảo trì: ${maintenanceData.length}`);
    console.log(`💵 Tổng revenue: ${revenueData.length}`);
    console.log(`\n💰 Doanh thu tháng này: ${thisMonthRevenue.toLocaleString()} VND`);
    console.log(`💰 Chi phí bảo trì tháng này: ${thisMonthMaintCost.toLocaleString()} VND`);
    console.log(`💰 Lợi nhuận ước tính: ${(thisMonthRevenue - thisMonthMaintCost).toLocaleString()} VND`);
    console.log("\n🔄 Hãy refresh Dashboard để xem dữ liệu mới!");

    await mongoose.disconnect();
    console.log("🔌 Đã ngắt kết nối MongoDB.");
}

main().catch((err) => {
    console.error("❌ Lỗi:", err);
    mongoose.disconnect();
    process.exit(1);
});
