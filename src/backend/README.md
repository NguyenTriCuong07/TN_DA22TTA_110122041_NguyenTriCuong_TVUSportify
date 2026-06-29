# Backend quản lý nhà thi đấu TVU

Backend được xây dựng bằng NestJS, MongoDB/Mongoose, JWT và phân quyền theo vai trò.

## Khởi chạy

```bash
npm install
copy .env.example .env
npm run start:dev
```

API mặc định chạy tại:

```text
http://localhost:3000/api
```

## Dữ liệu mẫu

Đặt `SEED_DEMO=true` trong `.env` để thêm dữ liệu mẫu cho sân, lịch đặt, bảo trì, doanh thu và người dùng.

## Tài khoản quản trị mặc định

```text
Tên đăng nhập: admin
Mật khẩu: admin123
```

## Một số API chính

- `GET /api`
- `GET /api/health`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/users`
- `GET /api/facilities`
- `GET /api/bookings`
- `GET /api/maintenance`
- `GET /api/revenue`

## Render deployment

File `.env` khong duoc day len GitHub, nen Render khong tu co cau hinh SePay.
Can nhap cac bien `SEPAY_*` va `PAYMENT_BANK_*` trong Environment cua backend
service tren Render, sau do redeploy service.

Xem checklist chi tiet tai `../../docs/Render_Env_Checklist.md`.
