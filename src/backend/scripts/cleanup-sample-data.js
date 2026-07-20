/**
 * Script xóa dữ liệu mẫu đã seed, chuẩn bị cho việc restore từ Atlas backup
 * Chạy: node scripts/cleanup-sample-data.js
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

async function main() {
    console.log("🔌 Đang kết nối MongoDB...");
    await mongoose.connect(MONGO_URI);
    console.log("✅ Kết nối thành công!");

    const db = mongoose.connection.db;

    // Xóa dữ liệu mẫu
    console.log("\n🗑️  Đang xóa dữ liệu mẫu...");

    const bookingResult = await db.collection("bookings").deleteMany({});
    console.log(`   ✅ Đã xóa ${bookingResult.deletedCount} bookings`);

    const maintenanceResult = await db.collection("maintenances").deleteMany({});
    console.log(`   ✅ Đã xóa ${maintenanceResult.deletedCount} bảo trì`);

    const revenueResult = await db.collection("revenues").deleteMany({});
    console.log(`   ✅ Đã xóa ${revenueResult.deletedCount} doanh thu`);

    console.log("\n✅ Đã xóa sạch dữ liệu mẫu!");
    console.log("👉 Bây giờ hãy restore dữ liệu từ MongoDB Atlas Backup.");
    console.log("   1. Vào MongoDB Atlas Console");
    console.log("   2. Chọn Cluster > ... (3 chấm) > Restore");
    console.log("   3. Chọn thời điểm trước khi chạy seed script");
    console.log("   4. Restore vào cluster hiện tại");

    await mongoose.disconnect();
    console.log("\n🔌 Đã ngắt kết nối MongoDB.");
}

main().catch((err) => {
    console.error("❌ Lỗi:", err);
    mongoose.disconnect();
    process.exit(1);
});
