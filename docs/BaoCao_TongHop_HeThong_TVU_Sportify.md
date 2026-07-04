# BAO CAO TONG HOP HE THONG TVU SPORTIFY

## 0. Cac cap nhat moi cua he thong

Tinh den ngay 16/06/2026, he thong da duoc bo sung va dieu chinh mot so noi dung quan trong:

- Bo sung **NewsModule** o backend de quan ly danh muc tin tuc va bai viet tin tuc bang MongoDB.
- Bo sung API cong khai cho tin tuc: danh muc active, danh sach tin published, tin noi bat va chi tiet tin theo slug/id.
- Bo sung API noi bo cho admin/manager quan ly danh muc tin tuc va bai viet; rieng thao tac xoa danh muc/bai viet chi danh cho admin.
- Bo sung trang **NewsDetailPage** va route `/tin-tuc/:identifier` de hien thi chi tiet bai viet.
- Trang tin tuc frontend uu tien lay du lieu tu backend, dong thoi giu `newsStore.js` lam du lieu fallback.
- Trang san cong khai duoc mo rong voi **timeline lich san** theo ngay, tuan va thang.
- API `/api/public/bookings/timeline` da ho tro them `from` va `to` de lay lich theo khoang ngay, khong chi theo mot ngay.
- Giao dien dat san cong khai bo sung loc timeline theo nhom san, tim kiem, modal chi tiet lich da dat va gom nhom san con nhu san 5 nguoi, cau long, pickleball.
- Giao dien public home, about, contact va styles tong the duoc tinh chinh, ho tro dark mode va bo cuc responsive tot hon.
- Phan han che va huong phat trien da duoc cap nhat lai vi module tin tuc backend hien da ton tai.

## 1. Thong tin chung ve de tai

### 1.1 Ten de tai

**Xay dung he thong quan ly nha thi dau va dat san the thao Dai hoc Tra Vinh**

Ten san pham trong qua trinh xay dung: **TVU Sportify**.

### 1.2 Boi canh hinh thanh de tai

Nha thi dau va cac san the thao trong truong dai hoc la nhom tai nguyen co tan suat su dung cao, phuc vu nhieu doi tuong nhu sinh vien, giang vien, can bo, cau lac bo, don vi noi bo va khach lien he ben ngoai. Neu viec quan ly duoc thuc hien bang so ghi chep, dien thoai, tin nhan hoac file Excel rieng le thi de phat sinh cac van de:

- Trung lich giua cac don vi cung dang ky mot khung gio.
- Can bo quan ly kho theo doi trang thai yeu cau dat san.
- Nguoi dung khong nam duoc san nao con trong, san nao dang bao tri.
- Kho thong ke doanh thu, tan suat khai thac va khung gio cao diem.
- Thong tin tai khoan, phan quyen va lich su yeu cau khong tap trung.
- Viec tiep nhan lien he, phan hoi va ho tro nguoi dung chua co quy trinh ro rang.

Tu nhung van de tren, de tai huong den viec xay dung mot he thong web giup so hoa quy trinh quan ly nha thi dau, quan ly san the thao, tiep nhan dat san, duyet lich, theo doi bao tri, quan ly doanh thu, ma giam gia va lien he cua nguoi dung.

### 1.3 Muc tieu tong quat

Xay dung mot he thong web co kha nang ho tro nha truong quan ly tap trung cac hoat dong cua nha thi dau va san the thao, bao gom cong khai thong tin san, tiep nhan dat san truc tuyen, kiem tra xung dot lich, quan ly phe duyet, theo doi thanh toan, thong ke doanh thu va ho tro phan quyen theo vai tro.

### 1.4 Muc tieu cu the

- Xay dung cong thong tin cong khai de nguoi dung xem san, xem tin tuc, xem gioi thieu, lien he va gui yeu cau dat san.
- Cho phep nguoi dung dang ky, dang nhap va theo doi lich su dat san cua minh.
- Cho phep can bo quan ly tiep nhan, loc, cap nhat, duyet, tu choi hoac huy phieu dat san.
- Kiem tra tinh kha dung cua san theo thoi gian bat dau, thoi gian ket thuc, trang thai dat san va lich bao tri.
- Quan ly danh muc san, khu vuc, loai san, gia theo gio, suc chua, hinh anh va trang thai hoat dong.
- Quan ly lich bao tri san theo trang thai scheduled, in_progress, done.
- Quan ly doanh thu, thong ke theo thang, theo khoang ngay va danh muc.
- Quan ly tai khoan, trang thai tai khoan va vai tro admin, manager, requester.
- Quan ly ma giam gia va kiem tra tinh hop le cua voucher.
- Tiep nhan va xu ly yeu cau lien he cua nguoi dung.
- Ho tro thanh toan chuyen khoan thong qua ma thanh toan va webhook SePay.

## 2. Pham vi he thong

### 2.1 Pham vi chuc nang da xay dung

He thong gom hai phan lon:

**Phan cong khai**

- Trang chu gioi thieu TVU Sportify.
- Trang danh sach san va chi tiet san.
- Chuc nang dat san cong khai.
- Kiem tra lich trong theo ngay va khung gio.
- Trang tin tuc.
- Trang gioi thieu.
- Trang lien he va gui yeu cau ho tro.
- Dang nhap, dang ky tai khoan nguoi dat san.
- Lich su dat san va lich su lien he cua nguoi dung.

**Phan quan tri/noi bo**

- Dashboard tong quan.
- Quan ly san.
- Quan ly phieu dat san.
- Duyet lich dat san.
- Quan ly bao tri.
- Quan ly tin tuc bang module backend rieng.
- Quan ly tai khoan.
- Bao cao thong ke.
- Quan ly ma giam gia.
- Quan ly yeu cau lien he.
- Quan ly doanh thu.

### 2.2 Gioi han de tai

- He thong chua tich hop cong thanh toan truc tuyen hoan chinh nhu VNPAY, MoMo hoac Stripe; hien co xu ly thanh toan chuyen khoan ngan hang va xac nhan qua SePay.
- He thong chua co ung dung mobile native.
- He thong chua tich hop email/Zalo/SMS gui thong bao tu dong day du.
- Tin tuc da co module backend rieng, tuy nhien frontend van giu kho du lieu cuc bo lam fallback khi API khong kha dung.
- Chua co module audit log rieng cho moi thao tac, tuy nhien co the bo sung trong giai do mo rong.

## 3. Doi tuong su dung va vai tro

### 3.1 Nguoi dung cong khai

La nguoi truy cap website ma khong can dang nhap. Doi tuong nay co the xem thong tin san, xem tin tuc, xem gioi thieu, gui lien he va tao phieu dat san cong khai.

### 3.2 Requester

La nguoi dung da dang ky tai khoan. Vai tro nay co the:

- Dang nhap vao he thong.
- Gui yeu cau dat san.
- Kiem tra san con trong.
- Xem lich su dat san cua minh.
- Xem lich su yeu cau lien he cua minh.

### 3.3 Manager

La can bo quan ly nha thi dau/san the thao. Vai tro nay co the:

- Quan ly danh sach san.
- Xem va xu ly phieu dat san.
- Phe duyet, tu choi, cap nhat hoac huy phieu dat.
- Lap va cap nhat lich bao tri.
- Xem dashboard va bao cao thong ke.
- Quan ly doanh thu.
- Quan ly voucher.
- Xu ly yeu cau lien he.

### 3.4 Admin

La quan tri vien cao nhat cua he thong. Ngoai cac quyen cua manager, admin con co the:

- Tao tai khoan noi bo.
- Cap nhat vai tro nguoi dung.
- Khoa/mo tai khoan.
- Xoa tai khoan.
- Quan tri toan bo cau hinh va du lieu nghiep vu.

## 4. Phan tich hien trang va van de nghiep vu

### 4.1 Hien trang quan ly thu cong

Trong mo hinh quan ly truyen thong, viec tiep nhan lich dat san thuong thuc hien qua trao doi truc tiep, dien thoai, tin nhan hoac file bang tinh. Cac hinh thuc nay co uu diem la de bat dau, khong can he thong ky thuat phuc tap, nhung khi so luong san va so luong yeu cau tang len thi de gay qua tai.

### 4.2 Cac van de chinh

- Du lieu bi phan tan o nhieu noi, kho doi soat.
- Kiem tra trung lich phu thuoc vao nguoi quan ly, de sai sot.
- Khong co trang thai xu ly ro rang cho tung yeu cau.
- Nguoi dung khong biet ly do bi tu choi hoac tien do xu ly.
- Viec bao tri co the trung voi lich da dat neu khong duoc khoa lich.
- Kho thong ke san nao duoc su dung nhieu, khung gio nao cao diem.
- Khong co cong cu loc theo ngay, trang thai, nguoi dat, muc dich.
- Khong co co che quan ly voucher va thanh toan tap trung.

### 4.3 Giai phap de xuat

Giai phap la xay dung he thong web theo mo hinh client-server:

- Frontend React cung cap giao dien cong khai va giao dien quan tri.
- Backend NestJS cung cap REST API.
- MongoDB luu tru du lieu.
- JWT dung cho xac thuc.
- RBAC dung cho phan quyen theo vai tro.
- Mongoose schema dung de mo hinh hoa du lieu.
- API cong khai cho nguoi dung dat san va tra cuu.
- API noi bo duoc bao ve de quan ly du lieu.

## 5. Yeu cau chuc nang

### 5.1 Nhom chuc nang xac thuc va tai khoan

- Dang ky tai khoan requester.
- Dang nhap bang username va password.
- Cap JWT access token sau khi dang nhap thanh cong.
- Luu token o localStorage phia frontend.
- Lay thong tin nguoi dung hien tai qua API `/api/auth/me`.
- Quan tri vien tao tai khoan noi bo.
- Quan tri vien thay doi vai tro va trang thai tai khoan.

### 5.2 Nhom chuc nang quan ly san

- Them san moi.
- Cap nhat thong tin san.
- Xoa san.
- Loc danh sach san theo khu vuc, trang thai, loai san va ten san.
- Cong khai danh sach san dang active cho nguoi dung.
- Quan ly thong tin ten san, khu vuc, dia chi, loai san, suc chua, gia theo gio, hinh anh, trang thai, loai san con va quan he san cha/con.

### 5.3 Nhom chuc nang dat san

- Tao phieu dat san tu nguoi dung cong khai hoac nguoi dung da dang nhap.
- Chon san, thoi gian bat dau, thoi gian ket thuc, muc dich su dung, thong tin lien he.
- Kiem tra thoi gian hop le.
- Khong cho dat san trong qua khu.
- Kiem tra xung dot voi phieu dang cho duyet hoac da duyet.
- Kiem tra xung dot voi lich bao tri.
- Quan ly trang thai phieu: pending, approved, rejected, cancelled.
- Nguoi quan ly duyet, tu choi, cap nhat hoac huy phieu.
- Tu dong tu choi cac phieu dang cho duyet neu trung voi phieu da duyet.
- Ho tro truong hop ghep san ghep cho hai doi cung khung gio.

### 5.4 Nhom chuc nang thanh toan

- Ghi nhan phuong thuc thanh toan.
- Neu la chuyen khoan, he thong sinh ma thanh toan dang `TVUxxxxxxxx`.
- Tinh so tien can dat coc/thanh toan theo thoi luong, gia san va mot so phu phi.
- Cung cap thong tin ngan hang cho nguoi dat.
- Cho phep tra cuu trang thai thanh toan cong khai bang ma phieu va so dien thoai.
- Cho phep kiem tra giao dich SePay.
- Nhan webhook SePay va cap nhat trang thai thanh toan thanh paid neu giao dich hop le.

### 5.5 Nhom chuc nang bao tri

- Lap lich bao tri cho mot san.
- Quan ly thoi gian bat dau, thoi gian ket thuc, tieu de, ghi chu.
- Cap nhat trang thai bao tri: scheduled, in_progress, done.
- Loc lich bao tri theo san, trang thai va khoang ngay.
- Khong cho dat san trung voi lich bao tri dang scheduled hoac in_progress.

### 5.6 Nhom chuc nang doanh thu va thong ke

- Them, sua, xoa ban ghi doanh thu.
- Loc doanh thu theo danh muc va khoang thoi gian.
- Tong hop doanh thu theo thang hoac theo khoang ngay.
- Dashboard tinh toan so luong phieu, doanh thu dat san, top san duoc dat, top khung gio, top khach hang.
- Bieu do trang thai phieu dat va xu huong dat san 7 ngay gan nhat.

### 5.7 Nhom chuc nang voucher

- Tao ma giam gia.
- Cap nhat trang thai ma giam gia.
- Thiet lap phan tram giam gia, ngay bat dau, ngay ket thuc, gioi han su dung.
- Kiem tra tinh hop le cua voucher o phia cong khai.
- Theo doi so luot da su dung.

### 5.8 Nhom chuc nang lien he

- Nguoi dung gui yeu cau lien he gom ho ten, email, so dien thoai, don vi, chu de, loai yeu cau va noi dung.
- Ho tro dinh kem tep dang data URL.
- Sinh ma yeu cau lien he.
- Nguoi dung tra cuu yeu cau lien he.
- Can bo quan ly cap nhat trang thai, noi dung phan hoi va nguoi xu ly.

### 5.9 Nhom chuc nang tin tuc

- Quan ly danh muc tin tuc gom ten danh muc, slug, mo ta, trang thai va thu tu sap xep.
- He thong tu khoi tao cac danh muc mac dinh nhu Thong bao, Su kien, Lich thi dau, Bao tri va Quy dinh su dung.
- Quan ly bai viet gom tieu de, slug, danh muc, tom tat, noi dung, hinh anh, loai anh, trang thai, tin noi bat, tin quan trong va ngay xuat ban.
- Ho tro trang thai bai viet: draft, published, hidden.
- Cong khai chi hien thi cac bai published.
- Cho phep loc tin theo danh muc, tu khoa, tin noi bat va tin quan trong.
- Co trang chi tiet tin tuc theo slug hoac id.
- Frontend co co che fallback sang `newsStore.js` neu API tin tuc tam thoi khong phan hoi.

### 5.10 Nhom chuc nang giao dien cong khai

- Trang chu.
- Trang san.
- Trang dat san.
- Trang lien he.
- Trang tin tuc.
- Trang chi tiet tin tuc.
- Trang ve chung toi.
- Trang lich su tai khoan.

### 5.11 Nhom chuc nang giao dien quan tri

- Dashboard.
- Quan ly san.
- Quan ly phieu dat.
- Duyet lich.
- Quan ly tin tuc.
- Quan ly tai khoan.
- Bao cao thong ke.
- Quan ly ma giam gia.
- Quan ly lien he.

## 6. Yeu cau phi chuc nang

### 6.1 Bao mat

- Mat khau khong luu truc tiep ma duoc bam bang bcrypt.
- API noi bo yeu cau JWT.
- Cac thao tac quan trong duoc gioi han theo vai tro.
- ValidationPipe cua NestJS loai bo truong khong hop le va chan du lieu ngoai DTO.
- CORS duoc bat de frontend co the goi API.
- Webhook SePay co the cau hinh API key de xac thuc.

### 6.2 Hieu nang

- Du lieu duoc loc o backend theo query nhu trang thai, san, khoang ngay, nguoi dat.
- Dashboard tinh toan tu danh sach booking va facility da lay ve.
- MongoDB phu hop voi mo hinh document va de mo rong truong du lieu.

### 6.3 Tinh dung dan du lieu

- Khong cho phep thoi gian ket thuc nho hon hoac bang thoi gian bat dau.
- Khong cho phep dat lich trong qua khu.
- Khong cho phep trung lich voi booking pending/approved.
- Khong cho phep trung voi bao tri scheduled/in_progress.
- Kiem tra quan he san cha/con va san lien quan khi xet xung dot.

### 6.4 Kha nang mo rong

- Backend chia theo module NestJS nen de them module moi.
- Frontend chia theo page, component, context va api client.
- Co the bo sung module email, mobile app, audit log, thanh toan online hoac notification ma khong can thay doi toan bo kien truc.

### 6.5 Kha dung

- Giao dien co phan cong khai cho nguoi dung va phan quan tri cho can bo.
- Menu duoc loc theo vai tro.
- Cac trang quan ly co bo loc, bang du lieu va trang thai ro rang.

## 7. Cong nghe su dung

### 7.1 Frontend

- **React 18**: xay dung giao dien theo component.
- **React Router DOM 6**: dinh tuyen trang cong khai va trang quan tri.
- **Vite 5**: cong cu build va dev server cho frontend.
- **Tailwind CSS/PostCSS/Autoprefixer**: ho tro xu ly CSS va tien ich giao dien.
- **CSS tuy bien** trong `frontend/src/styles.css`: dinh nghia giao dien thuc te cua he thong.
- **Fetch API**: goi REST API toi backend.
- **localStorage**: luu JWT token o phia client.

### 7.2 Backend

- **NestJS 10**: framework Node.js theo kien truc module, controller, service.
- **TypeScript**: tang tinh ro rang va an toan khi phat trien backend.
- **Mongoose 8**: ket noi va thao tac MongoDB.
- **MongoDB**: he quan tri co so du lieu NoSQL.
- **Passport JWT** va **@nestjs/jwt**: xac thuc bang JSON Web Token.
- **bcrypt**: bam mat khau nguoi dung.
- **class-validator** va **class-transformer**: kiem tra va bien doi du lieu dau vao.
- **Express body parser**: cau hinh gioi han JSON/urlencoded 5MB.

### 7.3 Co so du lieu

- **MongoDB database** mac dinh: `tvugym`.
- Chuoi ket noi lay tu bien moi truong `MONGO_URI`, neu khong co thi dung `mongodb://localhost:27017/tvugym`.

### 7.4 Tich hop ngoai

- **SePay API/Webhook**: ho tro xac nhan giao dich chuyen khoan.
- Cac bien moi truong lien quan:
  - `PAYMENT_BANK_NAME`
  - `PAYMENT_BANK_CODE`
  - `PAYMENT_BANK_ACCOUNT`
  - `PAYMENT_BANK_ACCOUNT_NAME`
  - `SEPAY_WEBHOOK_API_KEY`
  - `SEPAY_API_BASE_URL`
  - `SEPAY_API_BEARER_TOKEN`
  - `SEPAY_AMOUNT_FALLBACK_TOLERANCE`

## 8. Kien truc tong the

### 8.1 Mo hinh kien truc

He thong duoc xay dung theo mo hinh **Client - Server - Database**.

- Client la ung dung React chay tren trinh duyet.
- Server la NestJS REST API.
- Database la MongoDB.
- Client gui HTTP request den backend qua endpoint bat dau bang `/api`.
- Backend xu ly xac thuc, phan quyen, nghiep vu va truy van MongoDB.
- Backend tra ve JSON cho frontend hien thi.

### 8.2 Cau truc thu muc tong quan

```text
DeTai/
  backend/
    src/
      auth/
      bookings/
      common/
      contacts/
      facilities/
      health/
      maintenance/
      revenue/
      seed/
      users/
      vouchers/
      app.module.ts
      main.ts
  frontend/
    src/
      api/
      components/
      context/
      data/
      pages/
      App.jsx
      main.jsx
      styles.css
  image/
  DeCuong_ChiTiet_DoAn_TVU_NodeReactMongo.md
  PhanTich_DeTai_HeThong_QuanLy_NhaThiDau_TVU.md
```

### 8.3 Kien truc backend

Backend duoc chia thanh cac module:

- **AuthModule**: dang nhap, dang ky, lay thong tin nguoi dung hien tai.
- **UsersModule**: quan ly tai khoan va vai tro.
- **FacilitiesModule**: quan ly san va cong khai danh sach san.
- **BookingsModule**: quan ly dat san, kiem tra lich, duyet lich, thanh toan.
- **MaintenanceModule**: quan ly bao tri.
- **RevenueModule**: quan ly va tong hop doanh thu.
- **VouchersModule**: quan ly ma giam gia.
- **ContactsModule**: quan ly yeu cau lien he.
- **NewsModule**: quan ly danh muc tin tuc, bai viet tin tuc va API tin tuc cong khai.
- **HealthModule**: kiem tra tinh trang dich vu.
- **SeedModule**: khoi tao/bo sung du lieu mau.

### 8.4 Kien truc frontend

Frontend duoc chia thanh:

- **App.jsx**: dinh nghia routes.
- **api/client.js**: dong goi tat ca API call.
- **context/AuthContext.jsx**: quan ly phien dang nhap.
- **components/**: cac thanh phan dung chung nhu Layout, Sidebar, TopBar, NavBar, Footer.
- **pages/**: cac man hinh chuc nang.
- **data/newsStore.js**: kho tin tuc cuc bo dung lam fallback cho trang tin tuc khi API backend khong kha dung.
- **styles.css**: style tong hop cho giao dien.

## 9. Thiet ke co so du lieu

### 9.1 User

Collection quan ly tai khoan nguoi dung.

| Truong | Kieu du lieu | Y nghia |
| --- | --- | --- |
| username | string, unique | Ten dang nhap |
| passwordHash | string | Mat khau da bam |
| role | enum | admin, manager, requester |
| isActive | boolean | Trang thai hoat dong |
| createdAt, updatedAt | Date | Thoi gian tao/cap nhat |

### 9.2 Facility

Collection quan ly san/khu vuc the thao.

| Truong | Kieu du lieu | Y nghia |
| --- | --- | --- |
| name | string | Ten san |
| zone | string | Khu vuc |
| address | string | Dia chi/vi tri |
| type | string | Loai san |
| capacity | number | Suc chua |
| pricePerHour | number | Gia theo gio |
| imageUrl | string | Hinh anh |
| status | enum | active, maintenance, inactive |
| courtType | string | Loai san con, vi du san 5/san 7 |
| parentFacilityId | ObjectId | San cha |
| childFacilityIds | ObjectId[] | Danh sach san con |
| createdAt, updatedAt | Date | Thoi gian tao/cap nhat |

### 9.3 Booking

Collection quan ly phieu dat san.

| Truong | Kieu du lieu | Y nghia |
| --- | --- | --- |
| facilityId | ObjectId | San duoc dat |
| requesterName | string | Ho ten nguoi dat |
| purpose | string | Muc dich su dung |
| courtName | string | Ten san hien thi |
| requestType | string | Loai yeu cau |
| phone | string | So dien thoai |
| email | string | Email |
| paymentMethod | string | Phuong thuc thanh toan |
| paymentStatus | enum | unpaid, pending, paid, failed |
| paymentCode | string | Ma chuyen khoan |
| paymentAmount | number | So tien can chuyen |
| paidAmount | number | So tien da nhan |
| paidAt | Date | Thoi gian thanh toan |
| paymentTransactionId | string | Ma giao dich |
| paymentNote | string | Ghi chu thanh toan |
| promoCode | string | Ma khuyen mai |
| startTime | Date | Thoi gian bat dau |
| endTime | Date | Thoi gian ket thuc |
| status | enum | pending, approved, rejected, cancelled |
| notes | string | Ghi chu |
| createdBy | ObjectId | Tai khoan tao phieu |
| createdAt, updatedAt | Date | Thoi gian tao/cap nhat |

### 9.4 Maintenance

Collection quan ly lich bao tri.

| Truong | Kieu du lieu | Y nghia |
| --- | --- | --- |
| facilityId | ObjectId | San bao tri |
| title | string | Tieu de bao tri |
| startTime | Date | Thoi gian bat dau |
| endTime | Date | Thoi gian ket thuc |
| status | enum | scheduled, in_progress, done |
| notes | string | Ghi chu |
| createdAt, updatedAt | Date | Thoi gian tao/cap nhat |

### 9.5 Revenue

Collection quan ly doanh thu.

| Truong | Kieu du lieu | Y nghia |
| --- | --- | --- |
| category | string | Danh muc doanh thu |
| amount | number | So tien |
| occurredAt | Date | Ngay phat sinh |
| note | string | Ghi chu |
| createdAt, updatedAt | Date | Thoi gian tao/cap nhat |

### 9.6 Voucher

Collection quan ly ma giam gia.

| Truong | Kieu du lieu | Y nghia |
| --- | --- | --- |
| code | string, unique | Ma giam gia |
| discountPercent | number | Phan tram giam |
| startDate | Date | Ngay bat dau |
| endDate | Date | Ngay ket thuc |
| status | enum | active, inactive, expired |
| usageLimit | number | Gioi han su dung |
| usedCount | number | So lan da dung |
| note | string | Ghi chu |
| createdAt, updatedAt | Date | Thoi gian tao/cap nhat |

### 9.7 ContactRequest

Collection quan ly yeu cau lien he.

| Truong | Kieu du lieu | Y nghia |
| --- | --- | --- |
| requestCode | string, unique | Ma yeu cau |
| fullName | string | Ho ten |
| createdBy | string | ID nguoi tao neu co |
| createdByUsername | string | Username nguoi tao neu co |
| identityCode | string | Ma so/CCCD/MSSV neu co |
| email | string | Email |
| phone | string | So dien thoai |
| unit | string | Don vi |
| subject | string | Chu de |
| requestType | string | Loai yeu cau |
| detail | string | Noi dung |
| attachments | array | Tep dinh kem |
| acceptedTerms | boolean | Chap nhan dieu khoan |
| status | enum | new, processing, responded, completed |
| response | string | Noi dung phan hoi |
| handledBy | string | Nguoi xu ly |
| confirmationEmailSent | boolean | Trang thai gui email xac nhan |
| createdAt, updatedAt | Date | Thoi gian tao/cap nhat |

### 9.8 NewsCategory

Collection quan ly danh muc tin tuc.

| Truong | Kieu du lieu | Y nghia |
| --- | --- | --- |
| name | string, unique | Ten danh muc |
| slug | string, unique | Duong dan than thien |
| description | string | Mo ta danh muc |
| status | enum | active, hidden |
| sortOrder | number | Thu tu hien thi |
| createdAt, updatedAt | Date | Thoi gian tao/cap nhat |

Chi muc du lieu:

- `status`, `sortOrder`, `name`: ho tro loc danh muc dang hien thi va sap xep.

### 9.9 NewsArticle

Collection quan ly bai viet tin tuc.

| Truong | Kieu du lieu | Y nghia |
| --- | --- | --- |
| title | string | Tieu de bai viet |
| slug | string, unique | Duong dan than thien cua bai viet |
| category | string | Danh muc tin tuc |
| summary | string | Tom tat ngan |
| content | string | Noi dung bai viet |
| imageUrl | string | Anh dai dien hoac data URL |
| imageType | string | Loai anh minh hoa mac dinh |
| status | enum | draft, published, hidden |
| featured | boolean | Danh dau tin noi bat |
| important | boolean | Danh dau tin quan trong |
| publishedAt | Date | Thoi diem xuat ban |
| createdAt, updatedAt | Date | Thoi gian tao/cap nhat |

Chi muc du lieu:

- `status`, `publishedAt`, `createdAt`: ho tro lay danh sach tin da xuat ban moi nhat.
- `category`, `status`: ho tro loc theo danh muc.
- `featured`, `status`: ho tro lay tin noi bat.

## 10. Quy trinh nghiep vu chinh

### 10.1 Quy trinh dang ky va dang nhap

1. Nguoi dung nhap username va password.
2. Frontend goi API dang ky hoac dang nhap.
3. Backend kiem tra du lieu dau vao.
4. Khi dang ky, backend bam mat khau bang bcrypt va tao user role requester.
5. Khi dang nhap, backend so khop mat khau voi passwordHash.
6. Neu hop le, backend tra ve accessToken va thong tin user.
7. Frontend luu token vao localStorage va gan vao header Authorization cho cac request tiep theo.

### 10.2 Quy trinh dat san

1. Nguoi dung chon san.
2. Nguoi dung nhap ngay, gio bat dau, gio ket thuc va thong tin lien he.
3. Frontend goi API kiem tra availability.
4. Backend kiem tra thoi gian hop le va khong nam trong qua khu.
5. Backend xac dinh nhom san lien quan: san cha, san con, san ghep hoac cac san co quan he su dung chung khong gian.
6. Backend tim booking pending/approved co giao nhau ve thoi gian.
7. Backend tim maintenance scheduled/in_progress co giao nhau ve thoi gian.
8. Neu khong co xung dot, nguoi dung tao phieu dat.
9. Phieu mac dinh o trang thai pending.
10. Neu thanh toan chuyen khoan, backend sinh ma thanh toan va so tien can chuyen.

### 10.3 Quy trinh duyet lich

1. Manager hoac admin mo danh sach phieu cho duyet.
2. He thong hien thi thong tin san, nguoi dat, thoi gian, muc dich va trang thai thanh toan.
3. Can bo chon duyet hoac tu choi.
4. Neu duyet, backend kiem tra lai xung dot voi cac phieu approved.
5. Neu hop le, phieu duoc cap nhat thanh approved.
6. Cac phieu pending khac trung khung gio va trung san lien quan se bi tu dong chuyen sang rejected.
7. Neu tu choi, phieu duoc cap nhat thanh rejected va co the kem ghi chu ly do.

### 10.4 Quy trinh bao tri

1. Manager/admin tao lich bao tri cho mot san.
2. He thong luu thoi gian bat dau, ket thuc va trang thai.
3. Khi nguoi dung dat san, backend kiem tra xem khung gio co trung voi bao tri hay khong.
4. Neu trung voi bao tri scheduled/in_progress, he thong tu choi dat san.
5. Khi hoan tat, can bo cap nhat trang thai bao tri thanh done.

### 10.5 Quy trinh thanh toan chuyen khoan

1. Nguoi dung chon phuong thuc chuyen khoan.
2. Backend tinh so tien can thanh toan va sinh paymentCode.
3. Frontend hien thi ngan hang, so tai khoan, chu tai khoan, so tien va noi dung chuyen khoan.
4. Nguoi dung thuc hien chuyen khoan.
5. He thong co the nhan webhook tu SePay hoac nguoi dung bam kiem tra thanh toan.
6. Backend tim giao dich co ma thanh toan hoac so tien phu hop.
7. Neu giao dich hop le, booking duoc cap nhat paymentStatus thanh paid.
8. Neu so tien nho hon yeu cau, he thong danh dau failed va thong bao loi.

### 10.6 Quy trinh lien he

1. Nguoi dung gui form lien he.
2. Backend tao ma yeu cau va luu thong tin.
3. Manager/admin xem danh sach lien he.
4. Can bo cap nhat trang thai xu ly va noi dung phan hoi.
5. Nguoi dung co the tra cuu lai yeu cau bang thong tin lien quan.

### 10.7 Quy trinh quan ly va hien thi tin tuc

1. Manager hoac admin tao danh muc tin tuc neu can.
2. Khi tao danh muc, he thong sinh slug tu ten danh muc neu nguoi quan ly khong nhap slug rieng.
3. He thong kiem tra slug danh muc khong duoc trung.
4. Manager hoac admin tao bai viet gom tieu de, danh muc, tom tat, noi dung, hinh anh va trang thai.
5. Neu bai viet duoc dat trang thai published, he thong gan `publishedAt` bang thoi diem hien tai neu chua co ngay xuat ban.
6. API cong khai chi tra ve bai viet co trang thai published va danh muc hop le.
7. Nguoi dung co the xem danh sach tin, loc theo danh muc/tu khoa, xem tin noi bat va mo trang chi tiet theo slug.
8. Khi API backend khong kha dung, frontend co the dung du lieu fallback tu `newsStore.js` de trang tin tuc van hien thi noi dung mau.

## 11. Phan quyen he thong

| Chuc nang | Public | Requester | Manager | Admin |
| --- | --- | --- | --- | --- |
| Xem trang chu/tin tuc/gioi thieu | Co | Co | Co | Co |
| Xem danh sach san active | Co | Co | Co | Co |
| Dat san cong khai | Co | Co | Co | Co |
| Kiem tra availability cong khai | Co | Co | Co | Co |
| Xem lich su dat cua minh | Khong | Co | Khong | Khong |
| Quan ly phieu dat | Khong | Han che | Co | Co |
| Duyet/tu choi lich | Khong | Khong | Co | Co |
| Quan ly san | Khong | Khong | Co | Co |
| Quan ly bao tri | Khong | Khong | Co | Co |
| Quan ly doanh thu | Khong | Khong | Co | Co |
| Quan ly voucher | Khong | Khong | Co | Co |
| Quan ly lien he | Khong | Khong | Co | Co |
| Quan ly tin tuc | Khong | Khong | Co | Co |
| Quan ly tai khoan | Khong | Khong | Xem | Toan quyen |

## Bo sung noi dung chuong 3: Thiet ke API, giao dien va bao mat

### 3.5 Thiet ke API

He thong TVU Sportify su dung kien truc REST API de ket noi giua frontend React va backend NestJS. Tat ca API nghiep vu duoc dat sau tien to `/api`, trong do backend cau hinh global prefix trong `main.ts`. Du lieu trao doi giua client va server o dang JSON. Cac API noi bo yeu cau header `Authorization: Bearer <token>`, con cac API cong khai duoc tach rieng voi tien to `/public`.

#### 3.5.1 Nguyen tac thiet ke API

- API duoc thiet ke theo tai nguyen nghiep vu: `auth`, `users`, `facilities`, `bookings`, `maintenance`, `revenue`, `vouchers`, `contact-requests`, `news`.
- Moi module backend gom controller, service, schema va DTO rieng, giup tach ro tang dieu khien, tang nghiep vu va tang du lieu.
- Cac thao tac doc danh sach dung `GET`, tao moi dung `POST`, cap nhat dung `PATCH`, xoa/huy dung `DELETE`.
- API cong khai chi tra ve cac du lieu can hien thi cho nguoi dung, vi du san active, tin tuc published, lich timeline dang pending/approved.
- API quan tri duoc bao ve bang JWT va RolesGuard.
- Du lieu dau vao duoc kiem tra bang DTO ket hop `class-validator`, `class-transformer` va `ValidationPipe`.
- Cac loi nghiep vu tra ve HTTP status phu hop, vi du `BadRequestException` khi du lieu khong hop le va `NotFoundException` khi khong tim thay ban ghi.

#### 3.5.2 Cau truc endpoint tong quat

| Nhom API | Tien to | Doi tuong su dung | Muc dich |
| --- | --- | --- | --- |
| Xac thuc | `/api/auth` | Tat ca nguoi dung | Dang nhap, dang ky, lay thong tin token |
| San cong khai | `/api/public/facilities` | Public, requester | Xem danh sach san dang active va chi tiet san |
| San noi bo | `/api/facilities` | Admin, manager | Them, sua, xoa, loc danh sach san |
| Dat san cong khai | `/api/public/bookings` | Public, requester | Tao phieu dat, xem timeline, kiem tra kha dung, tra cuu thanh toan |
| Dat san noi bo | `/api/bookings` | Admin, manager, requester | Quan ly phieu dat, lich su cua requester, duyet/huy/cap nhat |
| Bao tri | `/api/maintenance` | Admin, manager | Lap va cap nhat lich bao tri |
| Doanh thu | `/api/revenue` | Admin, manager | Quan ly va tong hop doanh thu |
| Voucher | `/api/vouchers`, `/api/public/vouchers` | Admin, manager, public | Quan ly va kiem tra ma giam gia |
| Lien he | `/api/contact-requests`, `/api/public/contact-requests` | Admin, manager, public, requester | Gui, tra cuu va xu ly yeu cau lien he |
| Tin tuc | `/api/news`, `/api/public/news` | Admin, manager, public | Quan ly danh muc/bai viet va hien thi tin tuc |
| Webhook | `/api/webhooks/sepay` | SePay | Xac nhan giao dich chuyen khoan |

#### 3.5.3 API xac thuc va phien dang nhap

| Method | Endpoint | Body/Query | Ket qua | Quyen |
| --- | --- | --- | --- | --- |
| POST | `/api/auth/login` | `username`, `password` | Tra ve `accessToken` va thong tin user | Public |
| POST | `/api/auth/register` | `username`, `password` | Tao requester va tra ve token | Public |
| GET | `/api/auth/me` | Header JWT | Tra ve user tu token | User da dang nhap |

Sau khi dang nhap thanh cong, frontend luu token vao `localStorage` voi key `tvugym_token`. Moi request noi bo se gan token vao header `Authorization`. Neu token khong hop le, backend tu choi truy cap thong qua `JwtAuthGuard`.

#### 3.5.4 API san the thao

| Method | Endpoint | Tham so | Mo ta | Quyen |
| --- | --- | --- | --- | --- |
| GET | `/api/public/facilities` | `zone`, `status`, `type`, `name` | Lay danh sach san cong khai, mac dinh chi lay san active | Public |
| GET | `/api/public/facilities/:id` | `id` | Lay chi tiet mot san | Public |
| GET | `/api/facilities` | `zone`, `status`, `type`, `name` | Lay danh sach san noi bo | Da dang nhap |
| GET | `/api/facilities/:id` | `id` | Lay chi tiet san noi bo | Da dang nhap |
| POST | `/api/facilities` | `CreateFacilityDto` | Tao san moi | Admin, manager |
| PATCH | `/api/facilities/:id` | `UpdateFacilityDto` | Cap nhat thong tin san | Admin, manager |
| DELETE | `/api/facilities/:id` | `id` | Xoa san | Admin, manager |

Du lieu san gom ten san, khu vuc, dia chi, loai san, suc chua, gia theo gio, hinh anh, trang thai, loai san con va quan he san cha/con. Quan he san cha/con duoc dung khi kiem tra xung dot lich.

#### 3.5.5 API dat san va timeline

| Method | Endpoint | Tham so | Mo ta | Quyen |
| --- | --- | --- | --- | --- |
| GET | `/api/public/bookings/timeline` | `date` hoac `from`, `to` | Lay lich dat cong khai theo ngay/tuan/thang | Public |
| GET | `/api/public/bookings/availability` | `facilityId`, `startTime`, `endTime` | Kiem tra san con trong | Public |
| POST | `/api/public/bookings` | `CreateBookingDto` | Tao phieu dat cong khai | Public |
| GET | `/api/public/bookings/:id/payment` | `phone` | Lay thong tin thanh toan cua phieu dat | Public |
| POST | `/api/public/bookings/:id/payment/check` | `phone` | Kiem tra giao dich chuyen khoan qua SePay | Public |
| GET | `/api/bookings` | `status`, `facilityId`, `requester`, `purpose`, `from`, `to` | Loc danh sach phieu dat | Admin, manager |
| GET | `/api/bookings/me/history` | Header JWT | Lich su dat san cua requester | Requester |
| GET | `/api/bookings/availability/check` | `facilityId`, `startTime`, `endTime` | Kiem tra kha dung noi bo | Admin, manager, requester |
| POST | `/api/bookings` | `CreateBookingDto` | Tao phieu dat khi da dang nhap | Admin, manager, requester |
| PATCH | `/api/bookings/:id/status` | `status`, `notes` | Duyet, tu choi hoac cap nhat trang thai | Admin, manager |
| PATCH | `/api/bookings/matching/pair` | `firstBookingId`, `secondBookingId` | Ghep hai phieu san ghep | Admin, manager |
| PATCH | `/api/bookings/:id` | `UpdateBookingDetailsDto` | Cap nhat chi tiet phieu | Admin, manager |
| DELETE | `/api/bookings/:id` | `id` | Huy phieu dat | Admin |

Khi tao hoac cap nhat phieu dat, backend thuc hien cac buoc kiem tra:

1. Kiem tra `startTime < endTime`.
2. Khong cho dat lich trong qua khu.
3. Xac dinh cac san lien quan, gom san cha, san con va cac san dung chung khong gian.
4. Kiem tra xung dot voi booking co trang thai `pending` hoac `approved`.
5. Kiem tra xung dot voi maintenance co trang thai `scheduled` hoac `in_progress`.
6. Neu la chuyen khoan, sinh `paymentCode` va tinh `paymentAmount`.

#### 3.5.6 API thanh toan va webhook SePay

| Method | Endpoint | Du lieu | Mo ta |
| --- | --- | --- | --- |
| GET | `/api/public/bookings/:id/payment` | `phone` | Tra ve ma thanh toan, so tien, ngan hang, so tai khoan |
| POST | `/api/public/bookings/:id/payment/check` | `phone` | Goi SePay API de tim giao dich phu hop |
| POST | `/api/webhooks/sepay` | Payload tu SePay | Xac nhan thanh toan tu webhook |

Webhook co the duoc bao ve bang API key thong qua header `authorization`. Neu payload co ma thanh toan hop le va so tien nhan duoc du yeu cau, backend cap nhat `paymentStatus = paid`, luu `paidAmount`, `paidAt`, `paymentTransactionId` va `paymentNote`.

#### 3.5.7 API bao tri va doanh thu

| Nhom | Method | Endpoint | Mo ta | Quyen |
| --- | --- | --- | --- | --- |
| Bao tri | GET | `/api/maintenance` | Lay danh sach bao tri, loc theo san/trang thai/khoang ngay | Da dang nhap |
| Bao tri | POST | `/api/maintenance` | Tao lich bao tri | Admin, manager |
| Bao tri | PATCH | `/api/maintenance/:id/status` | Cap nhat trang thai bao tri | Admin, manager |
| Bao tri | PATCH | `/api/maintenance/:id` | Cap nhat chi tiet bao tri | Admin, manager |
| Bao tri | DELETE | `/api/maintenance/:id` | Xoa lich bao tri | Admin, manager |
| Doanh thu | GET | `/api/revenue` | Lay danh sach doanh thu | Admin, manager |
| Doanh thu | GET | `/api/revenue/summary` | Tong hop doanh thu theo thang/khoang ngay | Admin, manager |
| Doanh thu | POST | `/api/revenue` | Tao ban ghi doanh thu | Admin, manager |
| Doanh thu | PATCH | `/api/revenue/:id` | Cap nhat doanh thu | Admin, manager |
| Doanh thu | DELETE | `/api/revenue/:id` | Xoa doanh thu | Admin, manager |

#### 3.5.8 API voucher, lien he va tin tuc

| Nhom | Method | Endpoint | Mo ta | Quyen |
| --- | --- | --- | --- | --- |
| Voucher | GET | `/api/vouchers` | Lay danh sach voucher | Admin, manager |
| Voucher | POST | `/api/vouchers` | Tao voucher | Admin, manager |
| Voucher | PATCH | `/api/vouchers/:id` | Cap nhat voucher | Admin, manager |
| Voucher | DELETE | `/api/vouchers/:id` | Xoa voucher | Admin, manager |
| Voucher | GET | `/api/public/vouchers/validate` | Kiem tra ma giam gia | Public |
| Lien he | POST | `/api/public/contact-requests` | Gui yeu cau lien he | Public |
| Lien he | GET | `/api/public/contact-requests/lookup` | Tra cuu yeu cau lien he | Public |
| Lien he | GET | `/api/contact-requests/me/history` | Xem lich su lien he cua requester | Requester |
| Lien he | GET | `/api/contact-requests` | Quan ly danh sach lien he | Admin, manager |
| Lien he | PATCH | `/api/contact-requests/:id` | Cap nhat trang thai/phan hoi | Admin, manager |
| Tin tuc | GET | `/api/public/news/categories` | Lay danh muc active | Public |
| Tin tuc | GET | `/api/public/news/featured` | Lay tin noi bat published | Public |
| Tin tuc | GET | `/api/public/news` | Lay danh sach tin published | Public |
| Tin tuc | GET | `/api/public/news/:identifier` | Lay chi tiet tin theo slug/id | Public |
| Tin tuc | GET | `/api/news/categories` | Quan ly danh muc tin | Admin, manager |
| Tin tuc | POST | `/api/news/categories` | Tao danh muc | Admin, manager |
| Tin tuc | PATCH | `/api/news/categories/:id` | Cap nhat danh muc | Admin, manager |
| Tin tuc | DELETE | `/api/news/categories/:id` | Xoa danh muc | Admin |
| Tin tuc | GET | `/api/news` | Quan ly bai viet | Admin, manager |
| Tin tuc | POST | `/api/news` | Tao bai viet | Admin, manager |
| Tin tuc | PATCH | `/api/news/:id` | Cap nhat bai viet | Admin, manager |
| Tin tuc | DELETE | `/api/news/:id` | Xoa bai viet | Admin |

#### 3.5.9 Mau response va xu ly loi

API thanh cong tra ve JSON theo tung nghiep vu. Vi du response khi dang nhap:

```json
{
  "accessToken": "jwt-token",
  "user": {
    "sub": "userId",
    "username": "admin",
    "role": "admin"
  }
}
```

Response khi kiem tra san con trong:

```json
{
  "available": true,
  "message": "San con trong trong khung gio nay."
}
```

Response loi co the gom `message`, `error`, `statusCode`. Frontend trong `api/client.js` doc body response, lay `message/detail/error` va hien thi thong bao phu hop cho nguoi dung.

### 3.6 Thiet ke giao dien

Giao dien he thong duoc xay dung bang React, chia thanh hai nhom man hinh lon: giao dien cong khai va giao dien quan tri. Frontend dinh tuyen bang React Router DOM, cac API duoc dong goi trong `frontend/src/api/client.js`, trang thai dang nhap duoc quan ly bang `AuthContext`.

#### 3.6.1 Nguyen tac thiet ke giao dien

- Giao dien cong khai uu tien de tim san, xem lich va dat san nhanh.
- Giao dien quan tri uu tien hien thi du lieu dang bang, bo loc, trang thai va nut thao tac ro rang.
- Menu quan tri duoc loc theo vai tro dang nhap.
- Cac trang public gom header, dieu huong, noi dung chinh va footer dong nhat.
- Cac trang quan tri dung chung `Layout`, `Sidebar`, `TopBar` va vung noi dung.
- Giao dien co ho tro dark mode thong qua `ThemeToggle` va CSS variable trong `styles.css`.
- Cac man hinh chinh co responsive de su dung tren desktop va thiet bi co kich thuoc nho hon.

#### 3.6.2 So do dieu huong giao dien

| Route | Component | Doi tuong | Mo ta |
| --- | --- | --- | --- |
| `/` | `PublicHome` | Public | Trang chu gioi thieu he thong |
| `/san` | `PublicCourtsPage` | Public | Danh sach san, bo loc, timeline lich san |
| `/san/:facilityId` | `PublicCourtsPage` | Public | Chi tiet san |
| `/san/:facilityId/dat-san` | `PublicCourtsPage` | Public | Form dat san |
| `/tin-tuc` | `NewsPage` | Public | Danh sach tin tuc |
| `/tin-tuc/:identifier` | `NewsDetailPage` | Public | Chi tiet bai viet |
| `/ve-chung-toi` | `AboutPage` | Public | Gioi thieu ve he thong/don vi |
| `/lien-he` | `ContactPage` | Public | Gui va tra cuu lien he |
| `/login` | `LoginScreen` | Public | Dang nhap/dang ky |
| `/tai-khoan/lich-su` | `UserActivityPage` | Requester | Lich su dat san va lien he |
| `/app` | `DashboardPage` | Admin, manager | Dashboard quan tri |
| `/app/equipment` | `EquipmentPage` | Admin, manager | Quan ly san |
| `/app/booking` | `BookingPage` | Admin, manager | Quan ly phieu dat |
| `/app/approvals` | `ApprovalsPage` | Admin, manager | Duyet lich |
| `/app/news` | `NewsManagementPage` | Admin, manager | Quan ly tin tuc |
| `/app/analytics` | `AnalyticsPage` | Admin, manager | Bao cao thong ke |
| `/app/users` | `UsersPage` | Admin | Quan ly tai khoan |
| `/app/other/vouchers` | `OtherManagementPage` | Admin, manager | Quan ly voucher |
| `/app/other/contacts` | `OtherManagementPage` | Admin, manager | Quan ly lien he |

#### 3.6.3 Thiet ke giao dien cong khai

**Trang chu (`PublicHome`)**

- Hien thi thuong hieu TVU Sportify.
- Gioi thieu loi ich cua he thong dat san.
- Dieu huong nhanh den trang san, tin tuc, lien he va dang nhap.
- Dong bo giao dien voi header/footer public.

**Trang san va dat san (`PublicCourtsPage`)**

- Hien thi danh sach san active lay tu `/api/public/facilities`.
- Cho phep loc theo loai san va sap xep theo gia.
- Gom nhom cac san con nhu san bong da 5 nguoi, cau long, pickleball de nguoi dung de chon.
- Co timeline lich san theo ngay, tuan, thang.
- Co bo loc timeline theo tat ca, san nguyen, san ghep, bong da, pickleball, cau long, bong chuyen.
- Khi nguoi dung chon san, giao dien hien chi tiet san, gia tien, dia chi, suc chua va nut dat san.
- Form dat san gom thong tin nguoi dat, thoi gian, muc dich, loai yeu cau, ma giam gia va hinh thuc thanh toan.
- Giao dien tom tat gia hien thi tam tinh, giam gia va toan bo thanh tien can thanh toan.
- Neu chon chuyen khoan, he thong hien ma thanh toan, so tien, ngan hang, so tai khoan, chu tai khoan va QR neu co cau hinh.

**Trang tin tuc (`NewsPage`, `NewsDetailPage`)**

- Danh sach tin lay tu `/api/public/news`.
- Ho tro danh muc, tin noi bat va tim kiem theo tu khoa.
- Trang chi tiet lay bai viet theo slug/id.
- Neu API loi, frontend co the fallback ve `newsStore.js`.

**Trang lien he (`ContactPage`)**

- Form gui yeu cau lien he gom ho ten, email, so dien thoai, don vi, chu de, loai yeu cau, noi dung va tep dinh kem.
- Co khu vuc tra cuu yeu cau lien he da gui.
- Hien thi thong tin ho tro, FAQ va ban do/thong tin lien lac.

#### 3.6.4 Thiet ke giao dien quan tri

**Layout quan tri**

- `Sidebar` hien menu theo vai tro.
- `TopBar` hien tieu de trang, thong tin user va nut dang xuat.
- `RoleGate` ho tro an/hien mot so thanh phan theo vai tro.

**Dashboard (`DashboardPage`)**

- Tong hop so phieu trong thang.
- Bieu do trang thai pending/approved/rejected/cancelled.
- Doanh thu dat san thang nay va hom nay.
- Top san duoc dat nhieu.
- Top khung gio nong.
- Top khach hang dat san nhieu.

**Quan ly san (`EquipmentPage`)**

- Bang danh sach san.
- Form tao/cap nhat san.
- Quan ly gia, suc chua, loai san, trang thai, hinh anh, quan he san cha/con.

**Quan ly phieu va duyet lich (`BookingPage`, `ApprovalsPage`)**

- Loc phieu theo trang thai, san, nguoi dat, muc dich, khoang ngay.
- Cap nhat thong tin phieu.
- Duyet, tu choi, huy phieu.
- Ghep hai phieu san ghep.
- Hien trang thai thanh toan.

**Quan ly tin tuc (`NewsManagementPage`)**

- Quan ly danh muc tin.
- Tao, sua, xoa bai viet.
- Gan trang thai draft/published/hidden.
- Danh dau featured/important.

**Quan ly khac (`OtherManagementPage`)**

- Tab ma giam gia: tao/sua/xoa voucher, theo doi trang thai va so luot dung.
- Tab lien he: xem danh sach yeu cau, cap nhat trang thai, phan hoi va nguoi xu ly.

### 3.7 Thiet ke bao mat, phan quyen va rang buoc du lieu

#### 3.7.1 Xac thuc nguoi dung

He thong su dung JWT de xac thuc. Khi dang nhap thanh cong, backend tao token chua thong tin user nhu id, username va role. Frontend luu token trong `localStorage`; khi goi API noi bo, token duoc gan vao header:

```text
Authorization: Bearer <accessToken>
```

Backend su dung `JwtAuthGuard` de kiem tra token. Neu token khong ton tai, het han hoac sai chu ky, request bi tu choi.

#### 3.7.2 Bam mat khau

Mat khau nguoi dung khong duoc luu truc tiep trong database. Khi dang ky hoac tao tai khoan, backend dung bcrypt de bam mat khau va chi luu `passwordHash`. Khi dang nhap, backend so sanh password nguoi dung nhap voi `passwordHash`.

#### 3.7.3 Phan quyen theo vai tro RBAC

He thong co ba vai tro chinh:

| Vai tro | Mo ta | Quyen chinh |
| --- | --- | --- |
| `requester` | Nguoi dat san | Dat san, xem lich su cua minh, gui lien he |
| `manager` | Can bo quan ly | Quan ly san, lich, bao tri, doanh thu, voucher, lien he, tin tuc |
| `admin` | Quan tri vien | Toan quyen, bao gom quan ly tai khoan va xoa mot so du lieu quan trong |

Backend dung `@Roles(...)` ket hop `RolesGuard` de gioi han endpoint. Frontend cung an/hien menu theo vai tro, tuy nhien quyen that su van duoc kiem soat o backend.

#### 3.7.4 Kiem soat truy cap giao dien

- Neu user chua dang nhap va truy cap `/app`, frontend dieu huong ve `/login?type=staff`.
- Neu user co role `requester` truy cap `/app`, frontend dieu huong ve `/san`.
- Menu `Sidebar` chi hien cac chuc nang phu hop voi role.
- Trang quan ly tai khoan chi danh cho admin.

#### 3.7.5 Rang buoc du lieu dat san

Backend ap dung cac rang buoc nghiep vu quan trong:

- `startTime` phai nho hon `endTime`.
- Khong cho tao/cap nhat phieu dat trong qua khu.
- Khong cho dat trung voi phieu `pending` hoac `approved`.
- Khong cho dat trung voi lich bao tri `scheduled` hoac `in_progress`.
- Khi duyet mot phieu, backend kiem tra lai xung dot voi cac phieu da approved.
- Sau khi phieu duoc duyet, cac phieu pending trung khung gio co the bi tu dong tu choi.
- San cha/con va cac san dung chung khong gian duoc tinh la nhom xung dot.

#### 3.7.6 Kiem soat du lieu dau vao

Backend cau hinh `ValidationPipe` voi cac tuy chon:

- `whitelist: true`: chi nhan cac truong duoc khai bao trong DTO.
- `forbidNonWhitelisted: true`: tu choi request co truong khong hop le.
- `transform: true`: bien doi kieu du lieu theo DTO, vi du chuoi ngay thanh Date.

Co che nay giup giam loi du lieu va han che viec client gui them truong ngoai y muon.

#### 3.7.7 Bao mat webhook thanh toan

Webhook SePay co the duoc bao ve bang bien moi truong `SEPAY_WEBHOOK_API_KEY`. Khi co cau hinh API key, backend yeu cau header:

```text
Authorization: Apikey <SEPAY_WEBHOOK_API_KEY>
```

Neu header khong khop, webhook bi tu choi. Khi hop le, backend moi xu ly payload va cap nhat trang thai thanh toan.

#### 3.7.8 Han che va de xuat tang cuong bao mat

He thong hien da co xac thuc, phan quyen va validation co ban. Mot so diem co the phat trien them:

- Bo sung refresh token va co che het han token ro rang hon.
- Chuyen token tu `localStorage` sang httpOnly cookie neu can tang muc bao mat phien dang nhap.
- Bo sung audit log cho thao tac quan tri.
- Bo sung rate limit cho login, register, contact va public booking.
- Bo sung upload file rieng thay vi luu attachment bang data URL.
- Bo sung logging va monitoring cho webhook thanh toan.

## Bo sung noi dung chuong 4: Cai dat he thong

### 4.1 Moi truong cai dat va cong cu phat trien

He thong TVU Sportify duoc cai dat theo mo hinh tach rieng frontend va backend. Backend chay bang NestJS, frontend chay bang React/Vite, co so du lieu su dung MongoDB. Qua trinh phat trien co the thuc hien tren may local voi Node.js, npm va MongoDB.

| Thanh phan | Cong nghe/Cong cu | Vai tro |
| --- | --- | --- |
| Backend | NestJS 10, TypeScript | Xay dung REST API, xu ly nghiep vu, xac thuc, phan quyen |
| Frontend | React 18, Vite 5 | Xay dung giao dien public va giao dien quan tri |
| Database | MongoDB, Mongoose 8 | Luu tru users, facilities, bookings, maintenance, revenue, vouchers, contacts, news |
| Xac thuc | JWT, Passport JWT, bcrypt | Dang nhap, sinh token, bam mat khau |
| Validation | class-validator, class-transformer | Kiem tra du lieu dau vao |
| Styling | CSS tuy bien, Tailwind/PostCSS | Dinh nghia giao dien va responsive |
| Thanh toan | SePay API/Webhook | Doi soat giao dich chuyen khoan |

### 4.2 Cau truc source code

Source code cua he thong duoc chia thanh hai ung dung chinh:

```text
DeTai/
  backend/
    src/
      auth/
      bookings/
      common/
      contacts/
      facilities/
      health/
      maintenance/
      news/
      revenue/
      seed/
      users/
      vouchers/
      app.module.ts
      main.ts
  frontend/
    src/
      api/
      components/
      context/
      data/
      pages/
      App.jsx
      main.jsx
      styles.css
  image/
  BaoCao_TongHop_HeThong_TVU_Sportify.md
  HeThong_TVU_Sportify.dbml
  MoTa_Collections_TVU_Sportify.md
```

Trong backend, moi module duoc to chuc theo mau:

- `*.module.ts`: khai bao module, import schema va provider.
- `*.controller.ts`: dinh nghia endpoint API.
- `*.service.ts`: xu ly nghiep vu va thao tac database.
- `*.schema.ts`: dinh nghia Mongoose schema.
- `dto/`: dinh nghia du lieu dau vao cho API tao/cap nhat.

Trong frontend, cac thanh phan duoc to chuc theo:

- `api/client.js`: gom cac ham goi API.
- `context/AuthContext.jsx`: quan ly dang nhap, token, user hien tai.
- `components/`: cac component dung chung.
- `pages/`: cac man hinh chuc nang.
- `styles.css`: toan bo style chinh cua he thong.

### 4.3 Cai dat backend

Backend duoc cai dat trong thu muc `backend`. Cac script quan trong:

| Lenh | Chuc nang |
| --- | --- |
| `npm run start` | Chay backend o che do binh thuong |
| `npm run start:dev` | Chay backend che do watch khi phat trien |
| `npm run build` | Build TypeScript/NestJS |
| `npm run localize:demo` | Xu ly/localize du lieu demo |
| `npm run sync:facilities` | Dong bo du lieu san |
| `npm run fix:vietnamese` | Sua du lieu tieng Viet |

Quy trinh chay backend:

```bash
cd backend
npm install
npm run start:dev
```

Backend mac dinh chay o cong `3000`. Trong `main.ts`, he thong cau hinh:

- Gioi han body JSON va urlencoded la `5mb`.
- Global prefix la `/api`.
- Bat CORS voi `origin: true`, `credentials: true`.
- Dung `ValidationPipe` voi `whitelist`, `forbidNonWhitelisted`, `transform`.

### 4.4 Cau hinh bien moi truong backend

Backend doc bien moi truong tu module cau hinh rieng va su dung cac bien quan trong sau:

| Bien moi truong | Y nghia |
| --- | --- |
| `MONGO_URI` | Chuoi ket noi MongoDB, mac dinh `mongodb://localhost:27017/tvugym` |
| `JWT_SECRET` | Khoa bi mat ky JWT |
| `PAYMENT_BANK_NAME` | Ten ngan hang hien thi cho nguoi dat |
| `PAYMENT_BANK_CODE` | Ma ngan hang dung cho QR/thanh toan |
| `PAYMENT_BANK_ACCOUNT` | So tai khoan nhan chuyen khoan |
| `PAYMENT_BANK_ACCOUNT_NAME` | Ten chu tai khoan |
| `SEPAY_WEBHOOK_API_KEY` | API key bao ve webhook SePay |
| `SEPAY_API_BASE_URL` | Base URL cua SePay API |
| `SEPAY_API_BEARER_TOKEN` | Token goi API SePay |
| `SEPAY_AMOUNT_FALLBACK_TOLERANCE` | Bien do sai le khi tim giao dich theo so tien |

Neu khong cau hinh `MONGO_URI`, he thong ket noi database local `tvugym`. Neu khong cau hinh SePay token, chuc nang kiem tra giao dich chu dong se bao loi cau hinh, nhung cac chuc nang dat san co ban van co the hoat dong.

### 4.5 Cai dat frontend

Frontend duoc cai dat trong thu muc `frontend`. Cac script quan trong:

| Lenh | Chuc nang |
| --- | --- |
| `npm run dev` | Chay Vite dev server |
| `npm run build` | Build ung dung frontend |
| `npm run preview` | Preview ban build |

Quy trinh chay frontend:

```bash
cd frontend
npm install
npm run dev
```

Frontend goi API thong qua bien:

```text
VITE_API_BASE=http://localhost:3000/api
```

Neu khong khai bao `VITE_API_BASE`, frontend mac dinh goi `http://localhost:3000/api`.

### 4.6 Cai dat module xac thuc va phan quyen

Module `AuthModule` xu ly dang nhap, dang ky va lay thong tin user hien tai.

Quy trinh dang nhap:

1. Frontend gui `username`, `password` den `/api/auth/login`.
2. Backend tim user theo username.
3. Backend kiem tra `isActive`.
4. Backend dung bcrypt so sanh password voi `passwordHash`.
5. Neu hop le, backend sinh JWT.
6. Frontend luu token vao `localStorage`.

Phan quyen duoc cai dat bang:

- `JwtAuthGuard`: kiem tra token.
- `RolesGuard`: kiem tra role.
- `@Roles(...)`: gan quyen tren tung endpoint.
- `Sidebar`: loc menu tren frontend theo `user.role`.

### 4.7 Cai dat module quan ly san

Module `FacilitiesModule` gom:

- `FacilitySchema`: luu ten san, khu vuc, loai san, suc chua, gia, hinh anh, trang thai, san cha/con.
- `FacilitiesController`: cung cap API public va API noi bo.
- `FacilitiesService`: xu ly truy van, them, sua, xoa san.

Cac chuc nang da cai dat:

- Lay danh sach san active cho nguoi dung cong khai.
- Lay danh sach san noi bo co bo loc.
- Tao san moi.
- Cap nhat san.
- Xoa san.
- Ho tro quan he `parentFacilityId` va `childFacilityIds`.

### 4.8 Cai dat module dat san

Module `BookingsModule` la module nghiep vu trung tam cua he thong. Module nay lien ket voi `BookingSchema`, `FacilitySchema` va `MaintenanceSchema` de xu ly dat san va kiem tra xung dot.

Cac xu ly chinh:

- Tao phieu dat public hoac noi bo.
- Kiem tra lich trong theo san va thoi gian.
- Lay timeline dat san theo ngay, tuan hoac thang.
- Lay lich su dat san cua requester.
- Duyet, tu choi, huy phieu.
- Cap nhat chi tiet phieu.
- Ghep hai phieu san ghep.
- Sinh ma thanh toan khi chon chuyen khoan.
- Doi soat giao dich chuyen khoan qua SePay.

Khi tao phieu dat, service goi cac ham nghiep vu:

- `ensureValidTimeRange`: dam bao gio ket thuc sau gio bat dau.
- `ensureNotInPast`: chan dat lich trong qua khu.
- `getFacilityConflictContext`: xac dinh san lien quan.
- `ensureNoConflicts`: kiem tra trung booking va maintenance.
- `calculatePaymentAmount`: tinh so tien dat coc/thanh toan.

### 4.9 Cai dat module bao tri

Module `MaintenanceModule` quan ly lich bao tri. Moi lich bao tri gom san, tieu de, thoi gian bat dau, thoi gian ket thuc, trang thai va ghi chu.

Trang thai bao tri:

- `scheduled`: da len lich.
- `in_progress`: dang thuc hien.
- `done`: da hoan tat.

Khi nguoi dung dat san, backend xem cac lich `scheduled` va `in_progress` la cac khoang thoi gian khong kha dung.

### 4.10 Cai dat module doanh thu va bao cao

Module `RevenueModule` quan ly ban ghi doanh thu voi cac truong `category`, `amount`, `occurredAt`, `note`. API cho phep:

- Lay danh sach doanh thu.
- Them doanh thu.
- Cap nhat doanh thu.
- Xoa doanh thu.
- Tong hop doanh thu theo thang hoac khoang ngay.

Ngoai collection `revenue`, frontend dashboard chi ghi nhan doanh thu dat san tu cac booking co `paymentStatus = paid`, uu tien so tien thuc nhan (`paidAmount`) hoac so tien phai thanh toan (`paymentAmount`). Trang thai approved chi phuc vu quan ly lich, khong tu dong lam tang doanh thu. Cac chi so hien thi gom tong phieu dat, tong phieu da duyet, doanh thu thang, doanh thu hom nay, top san, top khung gio va top khach hang.

### 4.11 Cai dat module voucher

Module `VouchersModule` quan ly ma giam gia. Moi voucher gom:

- `code`: ma duy nhat, chuyen uppercase.
- `discountPercent`: phan tram giam.
- `startDate`, `endDate`: thoi gian hieu luc.
- `status`: active, inactive, expired.
- `usageLimit`, `usedCount`: gioi han va so luot da dung.

Frontend dat san goi API validate voucher de tinh giam gia va hien thi lai toan bo tong tien can thanh toan.

### 4.12 Cai dat module lien he

Module `ContactsModule` ho tro nguoi dung gui yeu cau lien he va can bo quan ly xu ly. Collection `ContactRequest` luu ma yeu cau, thong tin nguoi gui, noi dung, tep dinh kem, trang thai, phan hoi va nguoi xu ly.

Quy trinh lien he:

1. Public user gui form lien he.
2. Backend tao `requestCode`.
3. Nguoi dung co the tra cuu lai yeu cau.
4. Admin/manager xem danh sach yeu cau.
5. Admin/manager cap nhat trang thai va noi dung phan hoi.

### 4.13 Cai dat module tin tuc

Module `NewsModule` gom hai schema:

- `NewsCategory`: danh muc tin tuc.
- `NewsArticle`: bai viet tin tuc.

Chuc nang da cai dat:

- Tu tao cac danh muc mac dinh.
- Tao, sua, xoa danh muc.
- Tao, sua, xoa bai viet.
- Loc bai viet theo trang thai, danh muc, tu khoa, featured, important.
- API public chi hien thi bai viet `published`.
- Trang chi tiet tin tuc tim theo slug hoac ObjectId.
- Frontend fallback ve `newsStore.js` neu API backend khong kha dung.

### 4.14 Cai dat giao dien public

Giao dien public gom cac trang:

- `PublicHome`: trang chu.
- `PublicCourtsPage`: danh sach san, timeline, chi tiet san, form dat san.
- `NewsPage`: danh sach tin tuc.
- `NewsDetailPage`: chi tiet tin tuc.
- `AboutPage`: gioi thieu.
- `ContactPage`: lien he.
- `LoginScreen`: dang nhap/dang ky.
- `UserActivityPage`: lich su nguoi dung.

Trong `PublicCourtsPage`, frontend cai dat cac xu ly quan trong:

- Lay danh sach san public.
- Gom nhom san con thanh cum hien thi.
- Lay timeline theo `date` hoac `from/to`.
- Loc timeline theo nhom mon the thao.
- Kiem tra san trong.
- Tinh tam tinh, giam gia va tong tien; ho tro chuyen khoan toan bo hoac thanh toan truc tiep tai san.
- Hien thi thong tin chuyen khoan va nut kiem tra thanh toan.

### 4.15 Cai dat giao dien quan tri

Giao dien quan tri nam trong route `/app`, chi cho admin va manager. Cac trang quan tri:

- `DashboardPage`: tong quan va thong ke.
- `EquipmentPage`: quan ly san.
- `BookingPage`: quan ly phieu dat.
- `ApprovalsPage`: duyet lich.
- `AnalyticsPage`: bao cao thong ke.
- `UsersPage`: quan ly tai khoan.
- `NewsManagementPage`: quan ly tin tuc.
- `OtherManagementPage`: quan ly voucher va lien he.

Layout quan tri gom `Sidebar`, `TopBar` va `Layout`. Menu duoc loc theo role, giup requester khong truy cap duoc khu vuc quan tri.

### 4.16 Build va dong goi ung dung

Backend build:

```bash
cd backend
npm run build
```

Frontend build:

```bash
cd frontend
npm run build
```

Ket qua build frontend nam trong `frontend/dist`. Backend sau build co the chay bang NestJS production command tuy theo cau hinh trien khai. Khi trien khai that te, can cau hinh MongoDB URI, JWT secret, SePay token va bien frontend `VITE_API_BASE` dung voi domain backend.

## Bo sung noi dung chuong 5: Kiem thu va danh gia

### 5.1 Muc tieu kiem thu

Muc tieu cua qua trinh kiem thu la dam bao he thong TVU Sportify dap ung dung yeu cau chuc nang, dam bao rang buoc nghiep vu dat san, phan quyen theo vai tro, tinh dung dan du lieu va kha nang van hanh co ban.

Kiem thu tap trung vao cac nhom:

- Kiem thu smoke test de xac nhan backend dang hoat dong.
- Kiem thu xac thuc, sinh JWT va lay thong tin nguoi dung hien tai.
- Kiem thu API public khong yeu cau token.
- Kiem thu API noi bo danh cho admin/manager/requester co Bearer token.
- Kiem thu cac nghiep vu chinh: quan ly san, dat san, duyet lich, voucher, bao tri, doanh thu, lien he va tin tuc.
- Kiem thu validation dau vao, phan quyen theo vai tro va cac loi thuong gap khi goi API.
- Kiem thu giao dien public va quan tri sau khi API tra ve du lieu dung.

### 5.2 Phuong phap kiem thu

He thong phu hop voi cac hinh thuc kiem thu sau:

| Phuong phap | Noi dung ap dung |
| --- | --- |
| Kiem thu hop den | Kiem tra chuc nang qua giao dien va API ma khong can xem code |
| Kiem thu hop trang | Kiem tra logic service nhu kiem tra xung dot, tinh tien, validate voucher |
| Kiem thu tich hop | Kiem tra frontend goi API backend va backend thao tac MongoDB |
| Kiem thu phan quyen | Kiem tra role admin, manager, requester va public |
| Kiem thu API bang Postman | Goi truc tiep REST API theo collection, dung environment va bien dong de luu token/id |
| Kiem thu bien | Kiem tra thoi gian qua khu, gio ket thuc nho hon gio bat dau, voucher het han |
| Kiem thu hoi quy | Kiem tra lai cac chuc nang chinh sau khi them module tin tuc, timeline, voucher |

### 5.3 Moi truong kiem thu

| Thanh phan | Cau hinh |
| --- | --- |
| Backend | NestJS chay local cong `3000`, prefix `/api` |
| Frontend | Vite dev server |
| Database | MongoDB database `tvugym` |
| Cong cu API | Postman, collection `postman/TVU_Sportify.postman_collection.json` |
| Environment Postman | `TVU Sportify Local`, base URL `http://localhost:3000/api` |
| Browser | Chrome/Edge hoac trinh duyet tuong duong |
| Du lieu test | Tai khoan admin/manager/requester, danh sach san, booking mau, voucher mau, tin tuc mau |

Truoc khi kiem thu, can dam bao:

- Backend chay thanh cong.
- Frontend ket noi dung `VITE_API_BASE`.
- MongoDB co du lieu san va tai khoan test.
- Postman da import collection `TVU Sportify API` va environment `TVU Sportify Local`.
- Neu Postman bao loi `getaddrinfo ENOTFOUND {{baseUrl}}`, can chon dung environment hoac khai bao collection variable `baseUrl`.
- Neu kiem thu SePay, can cau hinh token va thong tin ngan hang.

### 5.4 Kiem thu API bang Postman

Bo kiem thu API duoc dong goi trong thu muc `postman` gom:

- `TVU_Sportify.postman_collection.json`: tap hop request kiem thu REST API.
- `TVU_Sportify_Local.postman_environment.json`: khai bao `baseUrl`, tai khoan admin, token va cac bien id dung lai giua cac request.
- `README_Postman_TVU_Sportify.md`: huong dan chay backend, import collection va thu tu chay test.

Thu tu chay khuyen nghi:

1. `Smoke / GET /api`
2. `Smoke / GET /health`
3. `Auth / Login admin`
4. `Auth / Get me`
5. `Public API / List public facilities`
6. `Admin - Facilities / Create facility`
7. `Admin - Bookings / Create booking`
8. Chay cac request con lai theo module can kiem thu.

Collection tu dong luu cac bien sau de cac request tiep theo su dung:

| Bien | Nguon sinh | Muc dich |
| --- | --- | --- |
| `accessToken` | Response cua `Auth / Login admin` | Gan vao Bearer token cho API noi bo |
| `facilityId` | Response list/create facility | Dung khi kiem tra availability, booking va maintenance |
| `bookingId` | Response create booking | Dung khi duyet lich hoac tra cuu payment |
| `requestCode` | Response create contact request | Dung khi tra cuu yeu cau lien he |

Bang nhom request API trong collection:

| Nhom Postman | Endpoint tieu bieu | Muc dich kiem thu | Ket qua mong doi |
| --- | --- | --- | --- |
| Smoke | `GET /api`, `GET /api/health` | Xac nhan backend dang chay va prefix `/api` dung | Tra ve HTTP 200 |
| Auth | `POST /auth/login`, `GET /auth/me` | Dang nhap admin, luu JWT, kiem tra token hop le va sai mat khau | Login thanh cong co `accessToken`; sai mat khau tra 401 |
| Public API | `/public/facilities`, `/public/bookings/availability`, `/public/contact-requests`, `/public/news` | Kiem tra cac API cong khai khong can token | Lay du lieu public, tao contact request thanh cong |
| Admin - Facilities | `/facilities` | Kiem tra danh sach, tao va cap nhat san bang token admin | Tao/cap nhat san thanh cong, luu `facilityId` |
| Admin - Bookings | `/bookings`, `/bookings/:id/status` | Kiem tra tao booking, xem danh sach va duyet booking | Tao booking pending, duyet thanh approved |
| Admin - Other Modules | `/vouchers`, `/maintenance`, `/revenue`, `/revenue/summary` | Kiem tra cac module quan tri con lai | Tao du lieu mau va doc tong hop thanh cong |

Ngoai cac request thanh cong, can chay them cac ca loi: khong chon environment, chua login nhung goi API noi bo, token sai, body thieu field bat buoc, sai kieu du lieu hoac tai khoan khong du quyen.

### 5.5 Kiem thu xac thuc va phan quyen

| Ma test | Dieu kien | Buoc thuc hien | Ket qua mong doi |
| --- | --- | --- | --- |
| AUTH_01 | Chua co token | Truy cap `/app` | Frontend chuyen ve `/login?type=staff` |
| AUTH_02 | Tai khoan requester | Dang nhap va truy cap `/app` | Frontend chuyen ve `/san` |
| AUTH_03 | Tai khoan admin | Dang nhap vao he thong | Vao duoc dashboard va thay menu quan ly tai khoan |
| AUTH_04 | Tai khoan manager | Dang nhap vao he thong | Vao duoc dashboard, khong co quyen quan ly tai khoan nhu admin |
| AUTH_05 | Sai mat khau | Goi `/api/auth/login` | Backend tra loi loi dang nhap |
| AUTH_06 | Token khong hop le | Goi API noi bo | Backend tu choi truy cap |
| AUTH_07 | Manager tao user | Goi `POST /api/users` | Bi tu choi do chi admin duoc tao user |
| AUTH_08 | Chua chon Postman environment | Goi request co URL `{{baseUrl}}` | Postman bao loi bien chua duoc resolve, can chon `TVU Sportify Local` |

### 5.6 Kiem thu quan ly san

| Ma test | Dieu kien | Buoc thuc hien | Ket qua mong doi |
| --- | --- | --- | --- |
| FAC_01 | Admin/manager dang nhap | Tao san voi du thong tin bat buoc | San moi duoc luu |
| FAC_02 | Thieu ten san | Tao san | Backend bao loi validation |
| FAC_03 | San dang active | Goi `/api/public/facilities` | San xuat hien tren trang public |
| FAC_04 | San inactive | Goi `/api/public/facilities` | San khong xuat hien mac dinh |
| FAC_05 | Cap nhat gia san | Sua `pricePerHour` | Gia moi hien tren public va admin |
| FAC_06 | Thiet lap san cha/con | Cap nhat parent/children | He thong dung quan he nay khi kiem tra xung dot |
| FAC_07 | Postman da co token admin | Chay `Admin - Facilities / Create facility` | Tao san mau va luu `facilityId` vao bien Postman |

### 5.7 Kiem thu dat san va xung dot lich

| Ma test | Dieu kien | Buoc thuc hien | Ket qua mong doi |
| --- | --- | --- | --- |
| BK_01 | San active, khung gio trong | Tao phieu dat | Tao booking `pending` |
| BK_02 | `endTime <= startTime` | Tao phieu dat | Bao loi thoi gian ket thuc phai sau thoi gian bat dau |
| BK_03 | Gio dat nam trong qua khu | Tao phieu dat | Bao loi khong duoc dat trong qua khu |
| BK_04 | Da co booking pending cung san cung gio | Tao phieu dat moi | Bao trung lich |
| BK_05 | Da co booking approved cung san cung gio | Tao phieu dat moi | Bao trung lich |
| BK_06 | Da co bao tri scheduled cung gio | Tao phieu dat | Bao trung lich bao tri |
| BK_07 | San con da duoc dat | Dat san cha cung gio | Bao xung dot san lien quan |
| BK_08 | San cha da duoc dat | Dat san con cung gio | Bao xung dot san lien quan |
| BK_09 | Phieu hop le | Manager duyet | Trang thai thanh `approved` |
| BK_10 | Nhieu phieu pending trung nhau | Duyet mot phieu | Cac phieu pending trung bi tu dong rejected |
| BK_11 | Hai phieu san ghep cung san, cung gio | Ghep san ghep | Hai phieu duoc approved va co ghi chu ghep |
| BK_12 | Postman da co `facilityId` | Chay `Admin - Bookings / Create booking` | Tao booking va luu `bookingId` vao bien Postman |

### 5.8 Kiem thu timeline lich san

| Ma test | Dieu kien | Buoc thuc hien | Ket qua mong doi |
| --- | --- | --- | --- |
| TL_01 | Co booking trong ngay | Xem timeline theo `date` | Timeline hien booking dung ngay |
| TL_02 | Co booking trong tuan | Xem timeline theo tuan | API goi `from/to`, hien booking trong khoang |
| TL_03 | Co booking trong thang | Xem timeline theo thang | Hien booking trong thang duoc chon |
| TL_04 | Loc theo bong da | Chon filter bong da | Chi hien cac san bong da phu hop |
| TL_05 | Chon o lich da dat | Mo modal chi tiet | Modal hien ten san, gio, nguoi dat, trang thai |
| TL_06 | Tim theo ten san | Nhap tu khoa | Danh sach timeline duoc loc dung |

### 5.9 Kiem thu thanh toan chuyen khoan

| Ma test | Dieu kien | Buoc thuc hien | Ket qua mong doi |
| --- | --- | --- | --- |
| PAY_01 | Chon thanh toan chuyen khoan | Tao booking | Booking co `paymentCode`, `paymentAmount`, `paymentStatus = pending` |
| PAY_02 | Chon thanh toan truc tiep | Tao booking | Booking co `paymentStatus = unpaid`, khong can ma chuyen khoan |
| PAY_03 | Nhap dung phone | Tra cuu payment | Tra ve thong tin thanh toan |
| PAY_04 | Nhap sai phone | Tra cuu payment | Bao thong tin khong khop |
| PAY_05 | Giao dich du tien | Webhook/kiem tra SePay | Cap nhat `paymentStatus = paid` |
| PAY_06 | Giao dich thieu tien | Webhook/kiem tra SePay | Bao loi hoac danh dau failed |
| PAY_07 | Chua cau hinh SePay token | Bam kiem tra thanh toan | Bao loi cau hinh SePay |

### 5.10 Kiem thu voucher

| Ma test | Dieu kien | Buoc thuc hien | Ket qua mong doi |
| --- | --- | --- | --- |
| VOU_01 | Voucher active, con han | Ap dung voucher | Tinh giam gia dung phan tram |
| VOU_02 | Voucher inactive | Ap dung voucher | Bao voucher khong kha dung |
| VOU_03 | Voucher expired | Ap dung voucher | Bao voucher het han |
| VOU_04 | Voucher vuot usageLimit | Ap dung voucher | Bao voucher het luot |
| VOU_05 | Admin tao voucher trung code | Luu voucher | Bao loi trung ma |
| VOU_06 | Postman da login admin | Chay `Admin - Other Modules / Create voucher` va `Validate voucher` | Tao voucher va API public validate duoc ma hop le |

### 5.11 Kiem thu lien he

| Ma test | Dieu kien | Buoc thuc hien | Ket qua mong doi |
| --- | --- | --- | --- |
| CON_01 | Form hop le | Gui lien he public | Tao contact request va sinh `requestCode` |
| CON_02 | Thieu email/phone | Gui lien he | Bao loi validation |
| CON_03 | Co attachment | Gui lien he | Attachment duoc luu trong document |
| CON_04 | Co requestCode/phone hop le | Tra cuu yeu cau | Hien dung thong tin yeu cau |
| CON_05 | Manager phan hoi | Cap nhat response/status | Yeu cau doi trang thai va luu phan hoi |
| CON_06 | Goi Postman public contact | Chay `Public API / Create public contact request` | Tao yeu cau va luu `requestCode` neu response co tra ve |

### 5.12 Kiem thu tin tuc

| Ma test | Dieu kien | Buoc thuc hien | Ket qua mong doi |
| --- | --- | --- | --- |
| NEWS_01 | Manager/admin dang nhap | Tao danh muc tin | Danh muc duoc luu, slug duy nhat |
| NEWS_02 | Tao danh muc trung slug | Luu danh muc | Bao loi slug da ton tai |
| NEWS_03 | Tao bai viet draft | Xem trang public | Bai viet khong hien |
| NEWS_04 | Bai viet published | Xem trang public | Bai viet hien trong danh sach |
| NEWS_05 | Slug bai viet hop le | Mo `/tin-tuc/:identifier` | Hien chi tiet bai viet |
| NEWS_06 | Xoa danh muc dang co bai | Goi xoa danh muc | Backend tu choi xoa |
| NEWS_07 | API tin tuc loi | Mo frontend | Frontend fallback sang `newsStore.js` neu co du lieu |
| NEWS_08 | Goi Postman public news | Chay `Public API / List public news` | API public tra danh sach bai viet hop le |

### 5.13 Kiem thu doanh thu, dashboard va bao cao

| Ma test | Dieu kien | Buoc thuc hien | Ket qua mong doi |
| --- | --- | --- | --- |
| REP_01 | Co booking approved | Mo dashboard | Tinh tong phieu va doanh thu dat san |
| REP_02 | Co nhieu booking theo san | Xem top san | Sap xep san theo so luot dat/doanh thu |
| REP_03 | Co booking trong 7 ngay | Xem bieu do xu huong | Hien du lieu 7 ngay |
| REP_04 | Them revenue | Xem danh sach revenue | Ban ghi xuat hien |
| REP_05 | Loc revenue theo thang | Goi summary | Tong tien dung khoang thoi gian |
| REP_06 | Postman da login admin | Chay `Create revenue` va `Revenue summary` | Tao ban ghi doanh thu va tong hop tra ve dung |

### 5.14 Kiem thu giao dien va kha dung

| Ma test | Noi dung | Ket qua mong doi |
| --- | --- | --- |
| UI_01 | Mo trang public tren desktop | Header, menu, noi dung khong vo layout |
| UI_02 | Mo trang public tren mobile | Cac khoi noi dung co responsive |
| UI_03 | Bat/tat dark mode | Mau sac doi dung, van doc duoc chu |
| UI_04 | Dang nhap admin | Menu admin hien day du |
| UI_05 | Dang nhap requester | Khong vao duoc khu quan tri |
| UI_06 | Form loi validation | Hien thong bao loi de hieu |
| UI_07 | Trang tin chi tiet khong ton tai | Hien thong bao khong tim thay va link quay lai |

### 5.15 Danh gia ket qua kiem thu

Qua cac kich ban kiem thu de xuat, he thong dap ung duoc cac yeu cau cot loi:

- Nguoi dung co the xem san, xem lich va gui phieu dat san.
- Backend chan duoc dat lich sai thoi gian, dat trong qua khu va trung lich.
- Quy trinh duyet lich va tu dong tu choi phieu trung giup giam xung dot.
- Admin/manager co the quan ly san, lich, bao tri, doanh thu, voucher, lien he va tin tuc.
- Requester chi duoc thao tac trong pham vi cua minh.
- Tin tuc co backend rieng va co trang chi tiet.
- Giao dien public va quan tri tach biet ro.
- Thanh toan chuyen khoan co ma thanh toan va co co che doi soat qua SePay.
- Bo request Postman giup lap lai nhanh cac ca smoke test, auth, public API va admin API trong moi truong local.

### 5.16 Han che trong kiem thu

Mot so han che con ton tai:

- Chua co bo test tu dong day du cho backend service va frontend component.
- Chua co kiem thu tai nang cao voi so luong booking lon.
- Chua co kiem thu bao mat chuyen sau nhu penetration test.
- Chua co kiem thu trien khai production tren domain that.
- Chua co kiem thu email/SMS vi he thong chua tich hop thong bao tu dong.
- Chuc nang upload tep lien he dang luu data URL, chua co kiem thu luu tru file rieng.
- Bo Postman hien moi phu hop smoke/integration test thu cong, chua thay the duoc test tu dong trong CI.

### 5.17 De xuat cai tien sau kiem thu

- Bo sung unit test cho `BookingsService`, dac biet cac ham kiem tra xung dot.
- Bo sung integration test cho API auth, bookings, facilities, vouchers, news.
- Bo sung end-to-end test cho luong dat san public va duyet lich admin.
- Bo sung test phan quyen tu dong cho tung endpoint.
- Bo sung Newman de chay collection Postman tu dong va xuat bao cao HTML/JSON.
- Bo sung rate limit va test chong spam form contact/booking.
- Bo sung dashboard server-side neu du lieu booking tang lon.
- Bo sung logging/audit log de phuc vu doi soat va dieu tra loi.

## 12. API tieu bieu

### 12.1 Auth

| Method | Endpoint | Mo ta |
| --- | --- | --- |
| POST | `/api/auth/login` | Dang nhap |
| POST | `/api/auth/register` | Dang ky requester |
| GET | `/api/auth/me` | Lay thong tin user hien tai |

### 12.2 Facilities

| Method | Endpoint | Mo ta |
| --- | --- | --- |
| GET | `/api/public/facilities` | Lay danh sach san active cong khai |
| GET | `/api/public/facilities/:id` | Lay chi tiet san cong khai |
| GET | `/api/facilities` | Lay danh sach san noi bo |
| POST | `/api/facilities` | Tao san |
| PATCH | `/api/facilities/:id` | Cap nhat san |
| DELETE | `/api/facilities/:id` | Xoa san |

### 12.3 Bookings

| Method | Endpoint | Mo ta |
| --- | --- | --- |
| GET | `/api/public/bookings/timeline` | Xem lich dat cong khai theo ngay hoac khoang ngay voi `date`, `from`, `to` |
| GET | `/api/public/bookings/availability` | Kiem tra san con trong |
| POST | `/api/public/bookings` | Tao phieu dat cong khai |
| GET | `/api/public/bookings/:id/payment` | Lay thong tin thanh toan |
| POST | `/api/public/bookings/:id/payment/check` | Kiem tra thanh toan SePay |
| GET | `/api/bookings` | Quan ly danh sach phieu dat |
| GET | `/api/bookings/me/history` | Lich su dat san cua requester |
| POST | `/api/bookings` | Tao phieu dat noi bo |
| PATCH | `/api/bookings/:id/status` | Cap nhat trang thai phieu |
| PATCH | `/api/bookings/matching/pair` | Ghep hai phieu san ghep |
| PATCH | `/api/bookings/:id` | Cap nhat chi tiet phieu |
| DELETE | `/api/bookings/:id` | Huy phieu |

### 12.4 Maintenance

| Method | Endpoint | Mo ta |
| --- | --- | --- |
| GET | `/api/maintenance` | Lay danh sach bao tri |
| POST | `/api/maintenance` | Tao lich bao tri |
| PATCH | `/api/maintenance/:id/status` | Cap nhat trang thai bao tri |
| PATCH | `/api/maintenance/:id` | Cap nhat chi tiet bao tri |
| DELETE | `/api/maintenance/:id` | Xoa lich bao tri |

### 12.5 Revenue

| Method | Endpoint | Mo ta |
| --- | --- | --- |
| GET | `/api/revenue` | Lay danh sach doanh thu |
| GET | `/api/revenue/summary` | Tong hop doanh thu |
| POST | `/api/revenue` | Tao doanh thu |
| PATCH | `/api/revenue/:id` | Cap nhat doanh thu |
| DELETE | `/api/revenue/:id` | Xoa doanh thu |

### 12.6 Users

| Method | Endpoint | Mo ta |
| --- | --- | --- |
| GET | `/api/users` | Lay danh sach tai khoan |
| GET | `/api/users/:id` | Lay chi tiet tai khoan |
| POST | `/api/users` | Tao tai khoan noi bo |
| PATCH | `/api/users/:id/role` | Cap nhat vai tro |
| PATCH | `/api/users/:id/status` | Cap nhat trang thai |
| DELETE | `/api/users/:id` | Xoa tai khoan |

### 12.7 Vouchers va Contacts

| Method | Endpoint | Mo ta |
| --- | --- | --- |
| GET | `/api/vouchers` | Lay danh sach voucher |
| POST | `/api/vouchers` | Tao voucher |
| PATCH | `/api/vouchers/:id` | Cap nhat voucher |
| DELETE | `/api/vouchers/:id` | Xoa voucher |
| GET | `/api/public/vouchers/validate` | Kiem tra voucher |
| POST | `/api/public/contact-requests` | Gui lien he |
| GET | `/api/public/contact-requests/lookup` | Tra cuu lien he |
| GET | `/api/contact-requests` | Quan ly lien he |
| PATCH | `/api/contact-requests/:id` | Cap nhat lien he |

### 12.8 News

| Method | Endpoint | Mo ta |
| --- | --- | --- |
| GET | `/api/public/news/categories` | Lay danh muc tin tuc active |
| GET | `/api/public/news/featured` | Lay danh sach tin noi bat da xuat ban |
| GET | `/api/public/news` | Lay danh sach tin da xuat ban, ho tro loc `category`, `keyword`, `featured`, `important` |
| GET | `/api/public/news/:identifier` | Lay chi tiet tin theo slug hoac id |
| GET | `/api/news/categories` | Quan ly danh muc tin tuc noi bo |
| POST | `/api/news/categories` | Tao danh muc tin tuc |
| PATCH | `/api/news/categories/:id` | Cap nhat danh muc tin tuc |
| DELETE | `/api/news/categories/:id` | Xoa danh muc tin tuc, chi admin |
| GET | `/api/news` | Quan ly danh sach bai viet noi bo |
| GET | `/api/news/:id` | Lay chi tiet bai viet noi bo |
| POST | `/api/news` | Tao bai viet |
| PATCH | `/api/news/:id` | Cap nhat bai viet |
| DELETE | `/api/news/:id` | Xoa bai viet, chi admin |

## 13. Thiet ke giao dien

### 13.1 Giao dien cong khai

Giao dien cong khai huong den nguoi dung cuoi, tap trung vao viec xem thong tin va dat san nhanh. Cac trang chinh:

- **PublicHome**: trang chu gioi thieu he thong, diem noi bat va dieu huong.
- **PublicCourtsPage**: danh sach san, chi tiet san, form dat san, bang timeline lich san theo ngay/tuan/thang va kiem tra lich.
- **NewsPage**: trang danh sach tin tuc, lay du lieu tu backend va co fallback cuc bo.
- **NewsDetailPage**: trang chi tiet tin tuc theo slug/id, hien thi noi dung bai viet va tin lien quan.
- **AboutPage**: trang gioi thieu.
- **ContactPage**: form lien he.
- **LoginScreen**: dang nhap/dang ky.
- **UserActivityPage**: lich su hoat dong cua nguoi dung.

### 13.2 Giao dien quan tri

Giao dien quan tri duoc bao boc trong `Layout`, gom `Sidebar`, `TopBar` va vung noi dung. Menu duoc loc theo vai tro dang nhap.

Cac trang quan tri:

- **DashboardPage**: thong ke tong quan.
- **BookingPage**: quan ly phieu dat.
- **ApprovalsPage**: duyet lich.
- **EquipmentPage**: quan ly san.
- **AnalyticsPage**: bao cao thong ke.
- **UsersPage**: quan ly tai khoan.
- **NewsManagementPage**: quan ly tin tuc.
- **OtherManagementPage**: quan ly voucher va lien he.

### 13.3 Dieu huong frontend

Mot so route quan trong:

| Route | Man hinh |
| --- | --- |
| `/` | Trang chu |
| `/san` | Danh sach san |
| `/san/:facilityId` | Chi tiet san |
| `/san/:facilityId/dat-san` | Dat san |
| `/lien-he` | Lien he |
| `/tin-tuc` | Tin tuc |
| `/tin-tuc/:identifier` | Chi tiet tin tuc |
| `/ve-chung-toi` | Gioi thieu |
| `/tai-khoan/lich-su` | Lich su nguoi dung |
| `/login` | Dang nhap |
| `/app` | Dashboard quan tri |
| `/app/booking` | Quan ly phieu dat |
| `/app/approvals` | Duyet lich |
| `/app/equipment` | Quan ly san |
| `/app/users` | Quan ly tai khoan |
| `/app/analytics` | Bao cao |
| `/app/other/vouchers` | Ma giam gia |
| `/app/other/contacts` | Lien he |

## 14. Cac xu ly nghiep vu noi bat

### 14.1 Kiem tra xung dot lich dat

He thong khong chi kiem tra trung lich tren dung mot san, ma con kiem tra cac san lien quan:

- San cha va san con.
- San bong da 7 nguoi co the anh huong den cac san 5 nguoi.
- San cau long va bong chuyen trong nha co the dung chung khong gian.
- San bong ro va pickleball co the co quan he su dung chung.

Dieu kien giao nhau ve thoi gian:

```text
booking.startTime < requestedEndTime
booking.endTime > requestedStartTime
```

Neu co booking pending/approved trung khung gio, he thong tra ve thong bao khong kha dung.

### 14.2 Kiem tra lich bao tri

Neu san hoac san lien quan co lich bao tri voi trang thai scheduled hoac in_progress va thoi gian giao voi khung gio dat, he thong khong cho tao phieu dat.

### 14.3 Ghep san ghep

He thong co xu ly dac biet cho requestType/purpose/notes lien quan den "san ghep". Hai phieu san ghep co the duoc ghep neu:

- La hai phieu khac nhau.
- Cung mot san.
- Cung khung gio.
- Khong bi rejected hoac cancelled.
- Khong xung dot voi phieu approved khac.

Khi ghep thanh cong, hai phieu duoc duyet va ghi chu thong tin ghep.

### 14.4 Tinh tien thanh toan

Neu phieu dat co ghi chu "Thanh tien", he thong co the lay tong tien tu ghi chu va tinh muc thanh toan theo ty le. Neu khong co, he thong tinh theo:

```text
Gia san theo gio * So gio dat
```

Mot so truong hop nhu "Su kien" co the co phu phi. He thong hien tai tinh so tien chuyen khoan theo ty le dat coc/thanh toan cau hinh trong code.

### 14.5 Timeline lich san cong khai

Trang san cong khai da bo sung bang timeline giup nguoi dung xem tinh trang san theo truc thoi gian. Cac dac diem chinh:

- Ho tro che do xem theo ngay, tuan va thang.
- Khi xem theo ngay, frontend goi API voi tham so `date`.
- Khi xem theo tuan hoac thang, frontend tinh danh sach ngay can xem va goi API voi `from` va `to`.
- Backend tra ve cac phieu co trang thai pending hoac approved giao voi khoang ngay da chon.
- Frontend hien thi cac khoang gio da co nguoi dat, phan biet san nguyen, san ghep va trang thai phieu.
- Co bo loc theo nhom san: tat ca, san nguyen, san ghep, bong da nhan tao, pickleball, cau long, bong chuyen.
- Co tim kiem trong timeline theo ten san hoac noi dung lien quan.
- Khi nguoi dung chon mot o lich, he thong hien thi modal thong tin chi tiet: ten san, loai san, ngay, khung gio, yeu cau dat san, trang thai va danh sach doi/nguoi dat.

### 14.6 Gom nhom san con tren giao dien dat san

Frontend co xu ly gom nhom mot so san thanh cum de nguoi dung de chon:

- San bong da nhan tao 5 nguoi gom cac san 5A, 5B, 5C neu du lieu phu hop.
- San cau long gom cac san cau long thanh phan.
- San pickleball gom cac san pickleball thanh phan.
- Neu san co quan he cha/con ro rang tu backend, giao dien hien thi theo cay cha/con.
- Neu khong co quan he cha/con nhung ten/loai san phu hop, frontend co the suy luan nhom de hien thi than thien hon.

## 15. Kiem thu de xuat

Cac ca kiem thu de xuat duoc uu tien thuc hien theo bo request Postman trong thu muc `postman`. Bo request nay giup kiem tra truc tiep cac REST API chinh truoc khi doi chieu tren giao dien frontend.

| Nhom kiem thu API | Request Postman tieu bieu | Muc dich |
| --- | --- | --- |
| Smoke | `Smoke / GET /api`, `Smoke / GET /health` | Kiem tra backend local va global prefix `/api` |
| Auth | `Auth / Login admin`, `Auth / Get me`, `Reject wrong password` | Kiem tra dang nhap, sinh JWT, token hop le va sai mat khau |
| Public API | `List public facilities`, `Check public booking availability`, `Create public contact request`, `List public news` | Kiem tra API cong khai khong can Bearer token |
| Admin - Facilities | `List facilities`, `Create facility`, `Update facility` | Kiem tra quan ly san va bien `facilityId` |
| Admin - Bookings | `Create booking`, `List bookings`, `Approve booking` | Kiem tra tao booking, danh sach booking va duyet lich |
| Admin - Other Modules | `Create voucher`, `Validate voucher`, `Create maintenance`, `Create revenue`, `Revenue summary` | Kiem tra voucher, bao tri, doanh thu va tong hop |

Khi chay Postman can chon environment `TVU Sportify Local` hoac dam bao collection variable `baseUrl = http://localhost:3000/api`. Request `Login admin` se luu `accessToken`; request tao/lay san se luu `facilityId`; request tao booking se luu `bookingId`.

### 15.1 Kiem thu chuc nang dat san

| Ma test | Noi dung | Ket qua mong doi |
| --- | --- | --- |
| TC_BK_01 | Dat san voi khung gio hop le | Tao phieu pending |
| TC_BK_02 | Dat san co endTime <= startTime | Bao loi |
| TC_BK_03 | Dat san trong qua khu | Bao loi |
| TC_BK_04 | Dat san trung phieu pending | Bao khong kha dung |
| TC_BK_05 | Dat san trung phieu approved | Bao khong kha dung |
| TC_BK_06 | Dat san trung lich bao tri | Bao khong kha dung |
| TC_BK_07 | Duyet mot phieu hop le | Trang thai thanh approved |
| TC_BK_08 | Huy phieu | Trang thai thanh cancelled |

### 15.2 Kiem thu phan quyen

| Ma test | Noi dung | Ket qua mong doi |
| --- | --- | --- |
| TC_AUTH_01 | Public goi API noi bo khong token | Bi tu choi |
| TC_AUTH_02 | Requester vao `/app` | Bi dieu huong ve trang san |
| TC_AUTH_03 | Manager tao tai khoan | Khong duoc phep |
| TC_AUTH_04 | Admin cap nhat role | Thanh cong |
| TC_AUTH_05 | Token sai/het han | Khong truy cap duoc API bao ve |

### 15.3 Kiem thu thanh toan

| Ma test | Noi dung | Ket qua mong doi |
| --- | --- | --- |
| TC_PAY_01 | Tao booking chuyen khoan | Co paymentCode va paymentAmount |
| TC_PAY_02 | Tra cuu payment dung so dien thoai | Tra ve thong tin thanh toan |
| TC_PAY_03 | Tra cuu payment sai so dien thoai | Bao thong tin khong khop |
| TC_PAY_04 | Webhook dung ma va du tien | paymentStatus thanh paid |
| TC_PAY_05 | Webhook duoi so tien can chuyen | paymentStatus failed hoac bao loi |

### 15.4 Kiem thu bao tri

| Ma test | Noi dung | Ket qua mong doi |
| --- | --- | --- |
| TC_MT_01 | Tao lich bao tri hop le | Luu lich scheduled |
| TC_MT_02 | Cap nhat trang thai in_progress | Thanh cong |
| TC_MT_03 | Dat san trung bao tri | He thong tu choi |
| TC_MT_04 | Chuyen bao tri sang done | San co the duoc dat neu khong con xung dot |

### 15.5 Kiem thu doanh thu va bao cao

| Ma test | Noi dung | Ket qua mong doi |
| --- | --- | --- |
| TC_RV_01 | Them doanh thu | Luu ban ghi |
| TC_RV_02 | Loc doanh thu theo thang | Tra ve dung khoang thoi gian |
| TC_RV_03 | Dashboard co booking approved | Tinh doanh thu dat san |
| TC_RV_04 | Top san theo so luot dat | Sap xep giam dan |

### 15.6 Kiem thu tin tuc va timeline cong khai

| Ma test | Noi dung | Ket qua mong doi |
| --- | --- | --- |
| TC_NEWS_01 | Tao danh muc tin tuc moi | Luu danh muc, slug khong trung |
| TC_NEWS_02 | Tao bai viet draft | Bai viet khong hien thi o public |
| TC_NEWS_03 | Chuyen bai viet sang published | Bai viet hien o trang tin tuc |
| TC_NEWS_04 | Mo `/tin-tuc/:identifier` voi slug hop le | Hien thi chi tiet bai viet |
| TC_NEWS_05 | Xoa danh muc dang co bai viet | He thong tu choi xoa |
| TC_TL_01 | Xem timeline theo ngay | Tra ve booking trong ngay |
| TC_TL_02 | Xem timeline theo tuan/thang | Tra ve booking trong khoang `from` - `to` |
| TC_TL_03 | Loc timeline theo mon the thao | Chi hien thi nhom san phu hop |
| TC_TL_04 | Chon o lich da dat | Hien modal thong tin chi tiet |

## 16. Trien khai va cau hinh

### 16.1 Yeu cau moi truong

- Node.js phien ban phu hop voi NestJS/Vite.
- MongoDB dang chay local hoac co URI ket noi.
- npm de cai dat package.

### 16.2 Chay backend

```bash
cd backend
npm install
npm run start:dev
```

Backend mac dinh lang nghe cong `3000` va dung prefix `/api`.

### 16.3 Chay frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend goi API qua bien moi truong:

```text
VITE_API_BASE=http://localhost:3000/api
```

Neu khong cau hinh, frontend mac dinh dung `http://localhost:3000/api`.

### 16.4 Build san pham

```bash
cd backend
npm run build

cd frontend
npm run build
```

## 17. Danh gia ket qua dat duoc

### 17.1 Ket qua ve pham vi chuc nang

He thong TVU Sportify da hoan thanh duoc phan lon cac chuc nang cot loi cua mot he thong quan ly nha thi dau va dat san the thao trong moi truong dai hoc. Cac chuc nang da duoc xay dung theo hai nhom doi tuong ro rang: nguoi dung cong khai/nguoi dat san va can bo quan tri he thong.

O phan cong khai, he thong da co cac trang chinh nhu trang chu, trang danh sach san, trang chi tiet san, trang dat san, trang tin tuc, trang chi tiet tin tuc, trang gioi thieu, trang lien he, trang dang nhap/dang ky va trang lich su hoat dong cua nguoi dung. Nguoi dung co the xem thong tin san dang hoat dong, xem lich dat san theo timeline, gui yeu cau dat san, gui yeu cau lien he, xem tin tuc va theo doi lich su cua minh sau khi dang nhap.

O phan quan tri, he thong da co dashboard tong quan, quan ly san, quan ly phieu dat, duyet lich, quan ly tin tuc, quan ly tai khoan, bao cao thong ke, quan ly voucher va quan ly yeu cau lien he. Cac trang nay duoc dat trong khu vuc `/app` va duoc bao ve theo phien dang nhap, dong thoi menu quan tri duoc hien thi theo vai tro cua nguoi dung.

Ve backend, he thong da tach thanh cac module ro rang gom `AuthModule`, `UsersModule`, `FacilitiesModule`, `BookingsModule`, `MaintenanceModule`, `RevenueModule`, `VouchersModule`, `ContactsModule`, `NewsModule`, `HealthModule` va `SeedModule`. Cach to chuc nay giup moi nhom chuc nang co controller, service, DTO va schema rieng, de bao tri va mo rong hon trong cac giai do sau.

### 17.2 Ket qua ve nghiep vu dat san

Nghiep vu dat san la phan trung tam cua he thong va da duoc xu ly tuong doi day du. He thong cho phep tao phieu dat san tu khu vuc cong khai hoac tu tai khoan da dang nhap. Moi phieu dat co thong tin san, nguoi dat, so dien thoai, email, muc dich su dung, thoi gian bat dau, thoi gian ket thuc, ghi chu, trang thai xu ly va thong tin thanh toan neu co.

He thong da ho tro cac trang thai phieu dat chinh gom `pending`, `approved`, `rejected` va `cancelled`. Khi nguoi dung gui yeu cau, phieu dat mac dinh o trang thai cho duyet. Can bo quan ly co the duyet, tu choi, cap nhat hoac huy phieu tuy theo tinh huong nghiep vu.

Co che kiem tra xung dot lich da duoc xay dung theo nhieu lop:

- Kiem tra thoi gian ket thuc phai lon hon thoi gian bat dau.
- Khong cho phep dat san trong qua khu.
- Kiem tra trung lich voi cac phieu `pending` hoac `approved`.
- Kiem tra trung lich voi bao tri co trang thai `scheduled` hoac `in_progress`.
- Kiem tra them cac san lien quan nhu san cha, san con hoac cac san co kha nang dung chung khong gian.

Diem noi bat cua he thong la khong chi kiem tra trung lich tren mot san don le, ma con tinh den quan he tai nguyen. Vi du san cha/con, san bong da 7 nguoi va cac san 5 nguoi, san cau long/bong chuyen trong nha, san bong ro/pickleball co the anh huong den nhau tuy theo cach to chuc du lieu. Dieu nay lam cho nghiep vu dat san sat hon voi thuc te van hanh nha thi dau.

Trang san cong khai da co timeline lich san theo ngay, tuan va thang. API `/api/public/bookings/timeline` da ho tro truy van theo `date` hoac theo khoang `from` - `to`, giup frontend hien thi lich san linh hoat hon. Nguoi dung co the loc timeline theo nhom san, tim kiem va xem chi tiet cac khung gio da co lich dat.

He thong cung da co xu ly rieng cho truong hop ghep hai phieu san ghep. Khi hai phieu phu hop ve san, khung gio va trang thai, can bo quan ly co the ghep cap de duyet hai yeu cau cung luc. Day la mot diem nghiep vu dac thu, phu hop voi cac mon the thao can ghep doi/cap thi dau.

### 17.3 Ket qua ve thanh toan, voucher va lien he

He thong da co co che ho tro thanh toan chuyen khoan ngan hang. Khi nguoi dung chon phuong thuc chuyen khoan, backend co the sinh ma thanh toan dang `TVUxxxxxxxx`, tinh so tien can thanh toan va tra ve thong tin ngan hang cho frontend hien thi. Nguoi dung co the tra cuu thong tin thanh toan bang ma phieu va so dien thoai.

Tich hop SePay da duoc xay dung o muc ho tro kiem tra giao dich va nhan webhook. Khi giao dich co ma thanh toan hop le va so tien phu hop, he thong cap nhat trang thai thanh toan cua booking thanh `paid`, dong thoi luu cac thong tin nhu so tien da nhan, thoi gian thanh toan, ma giao dich va ghi chu thanh toan.

Module voucher da cho phep quan ly ma giam gia, phan tram giam, thoi gian hieu luc, gioi han su dung, so luot da su dung va trang thai. Phia cong khai co API kiem tra tinh hop le cua voucher de ho tro quy trinh dat san.

Module lien he da cho phep nguoi dung gui yeu cau ho tro voi thong tin ca nhan, don vi, chu de, loai yeu cau, noi dung va tep dinh kem dang data URL. He thong sinh ma yeu cau lien he, cho phep tra cuu lai yeu cau va cho phep can bo quan ly cap nhat trang thai, noi dung phan hoi, nguoi xu ly.

### 17.4 Ket qua ve quan tri noi dung va bao cao

Module tin tuc da duoc bo sung hoan chinh o backend voi hai collection chinh la danh muc tin tuc va bai viet tin tuc. He thong ho tro tao, cap nhat, an/hien danh muc; tao, cap nhat, xuat ban, an bai viet; danh dau tin noi bat, tin quan trong va hien thi bai viet cong khai theo slug hoac id.

Frontend da co trang danh sach tin tuc va trang chi tiet tin tuc. Trang tin tuc uu tien lay du lieu tu backend, dong thoi van giu `newsStore.js` lam du lieu fallback khi API khong kha dung. Cach lam nay giup giao dien public van co noi dung hien thi trong qua trinh phat trien hoac khi backend tam thoi chua san sang.

Phan bao cao va dashboard da tong hop duoc cac thong tin quan trong nhu so luong phieu dat, doanh thu, trang thai phieu, san duoc dat nhieu, khung gio pho bien va xu huong dat san. Module doanh thu rieng cho phep them, sua, xoa va tong hop cac khoan doanh thu theo danh muc va thoi gian.

### 17.5 Ket qua ve ky thuat

Ve ky thuat, he thong da ap dung duoc kien truc client-server ro rang. Frontend React/Vite dong vai tro ung dung mot trang, su dung React Router de dieu huong giua cac trang public va dashboard admin. Backend NestJS cung cap REST API voi global prefix `/api`, xu ly nghiep vu va ket noi MongoDB thong qua Mongoose.

He thong da co xac thuc JWT, bam mat khau bang bcrypt va phan quyen theo vai tro `admin`, `manager`, `requester`. Cac API noi bo duoc bao ve bang guard, con cac API cong khai duoc tach rieng bang tien to `/public`. Du lieu dau vao duoc kiem tra qua DTO, `class-validator`, `class-transformer` va `ValidationPipe`, giup han che du lieu khong hop le vao tang nghiep vu.

Co so du lieu MongoDB duoc thiet ke theo cac collection phu hop voi nghiep vu: users, facilities, bookings, maintenance, revenue, vouchers, contact requests, news categories va news articles. Cac schema co timestamp tao/cap nhat, mot so truong duoc danh chi muc de ho tro truy van theo trang thai, thoi gian, slug, danh muc hoac ma thanh toan.

Frontend da co cau truc tach rieng `api/client.js`, `context/AuthContext.jsx`, cac component dung chung va cac page chuc nang. Giao dien da duoc tinh chinh de ho tro public site, admin dashboard, responsive layout va dark mode o muc giao dien.

### 17.6 Ket qua ve kha nang ap dung thuc te

Voi cac chuc nang hien co, TVU Sportify co the xem la mot phien ban MVP kha hoan chinh cho bai toan quan ly san the thao trong truong dai hoc. He thong da giai quyet duoc cac van de quan trong cua cach quan ly thu cong nhu trung lich, kho theo doi trang thai phieu dat, kho cong khai lich san, kho tong hop doanh thu va kho quan ly lien he.

Neu duoc bo sung them kiem thu tu dong, thong bao, audit log, quy trinh thanh toan day du va cau hinh trien khai san xuat, he thong co kha nang dua vao thu nghiem trong pham vi noi bo nha truong hoac mot don vi quan ly san the thao quy mo vua.

## 18. Han che va huong phat trien

### 18.1 Han che hien tai

Mac du he thong da co day du cac module chinh, van con mot so han che can duoc nhin nhan dung voi trang thai thuc te:

- He thong chua co bo kiem thu tu dong day du cho backend va frontend. Cac chuc nang hien chu yeu duoc kiem tra thu cong trong qua trinh phat trien.
- Chua co collection/module audit log rieng de ghi lai lich su thao tac cua admin va manager, vi vay viec truy vet ai da sua/xoa/duyet du lieu nao chua that su day du.
- Phan thong bao tu dong chua hoan chinh. He thong chua tich hop gui email, SMS hoac Zalo khi phieu dat duoc tao, duyet, tu choi, thanh toan thanh cong hoac khi yeu cau lien he duoc phan hoi.
- Thanh toan moi dung o muc ho tro chuyen khoan ngan hang, ma thanh toan va SePay webhook/check transaction. He thong chua tich hop cong thanh toan truc tuyen hoan chinh nhu VNPAY, MoMo, Stripe; chua co quy trinh hoan tien, doi soat nang cao hoac xu ly tranh chap thanh toan.
- Module tin tuc da co backend va frontend, nhung chua co rich-text editor chuyen nghiep, chua co upload file/anh rieng len server hoac dich vu luu tru ngoai. Anh bai viet hien co the dung URL hoac data URL, chua toi uu cho du lieu lon.
- Tep dinh kem cua lien he dang duoc ho tro theo huong data URL, phu hop voi demo va tep nho nhung chua phu hop khi trien khai that voi nhieu tep hoac tep dung luong lon.
- Dashboard va bao cao da co cac thong ke can thiet, tuy nhien mot phan tinh toan van phu thuoc vao du lieu frontend hoac cac truy van tong hop co ban. Chua co lop bao cao server-side nang cao, cache thong ke, phan trang/lazy loading toi uu cho du lieu lon.
- Phan quyen hien tai dang theo vai tro tong quat `admin`, `manager`, `requester`; chua co permission chi tiet theo tung thao tac, tung khu vuc san, tung nhom nguoi dung hoac tung don vi quan ly.
- Chua co ung dung mobile native va chua co che do offline/PWA hoan chinh cho nguoi dung dat san tren thiet bi di dong.
- Chua co chuc nang xuat bao cao PDF/Excel tu giao dien, trong khi day la nhu cau thuc te khi ban giao so lieu cho phong ban hoac lanh dao.
- Cau hinh bang gia con don gian, chu yeu dua tren gia theo gio cua san va mot so logic tinh tien trong he thong. Chua co bang gia linh hoat theo khung gio cao diem, ngay le, loai doi tuong, goi thue dai han hoac chinh sach mien/giam rieng.
- He thong chua co cac thanh phan van hanh san xuat day du nhu logging tap trung, monitoring, rate limiting, backup/restore tu dong, CI/CD va cau hinh Docker hoa hoan chinh.
- Trang quan ly san hien dang dam nhan vai tro quan ly co so/san the thao. He thong chua co module thiet bi dung nghia de quan ly dung cu, tai san, so luong ton kho, tinh trang muon/tra hoac bao tri thiet bi rieng.

### 18.2 Huong phat trien ngan han

Trong giai do tiep theo, nen uu tien cac cai tien co tac dong truc tiep den do tin cay va kha nang su dung thuc te:

- Bo sung kiem thu tu dong cho cac nghiep vu quan trong: dang nhap, phan quyen, tao booking, kiem tra xung dot, duyet lich, bao tri, thanh toan, voucher va tin tuc.
- Xay dung module audit log de ghi lai lich su thao tac cua admin/manager, bao gom thao tac tao, sua, xoa, duyet, tu choi, huy va cap nhat thanh toan.
- Tich hop thong bao email truoc, sau do mo rong sang Zalo/SMS neu can. Cac su kien nen gui thong bao gom tao phieu, duyet phieu, tu choi phieu, thanh toan thanh cong, lich sap dien ra va phan hoi lien he.
- Nang cap thanh toan bang cach hoan thien doi soat SePay, them trang quan ly giao dich, lich su webhook, trang thai thanh toan chi tiet va quy trinh xu ly thanh toan sai/noi dung sai/so tien thieu.
- Bo sung upload file rieng cho tin tuc va lien he, luu file tren server hoac dich vu luu tru ngoai, chi luu URL/metadata trong MongoDB de giam tai co so du lieu.
- Nang cap module tin tuc voi rich-text editor, xem truoc bai viet, hen gio xuat ban, SEO title/description va quan ly anh dai dien tot hon.
- Hoan thien xuat bao cao Excel/PDF cho doanh thu, danh sach booking, lich san, thong ke san va yeu cau lien he.
- Chuyen cac thong ke nang len backend de giam tai frontend, them phan trang, loc nang cao va cache thong ke cho dashboard.

### 18.3 Huong phat trien trung va dai han

Sau khi cac chuc nang nen tang on dinh, he thong co the mo rong theo cac huong sau:

- Xay dung ung dung mobile hoac PWA cho sinh vien, giang vien va can bo quan ly, toi uu thao tac dat san nhanh tren dien thoai.
- Tich hop cong thanh toan truc tuyen day du nhu VNPAY, MoMo hoac Stripe, ho tro thanh toan online, hoan tien, bien lai va doi soat tu dong.
- Bo sung module cau hinh bang gia linh hoat theo khung gio, ngay trong tuan, ngay le, loai san, loai doi tuong, giai dau/su kien va goi thue dai han.
- Mo rong phan quyen tu role-based access control sang permission-based access control, cho phep cau hinh quyen chi tiet theo chuc nang, khu vuc san va don vi quan ly.
- Them module quan ly thiet bi/tai san rieng: danh muc thiet bi, so luong, tinh trang, lich bao tri, muon/tra va thong ke hao mon.
- Them chuc nang danh gia san sau khi su dung, ghi nhan phan hoi cua nguoi dung ve chat luong san, thai do phuc vu va muc do hai long.
- Them lich nhac tu dong va dong bo lich voi Google Calendar/Outlook Calendar cho nguoi dat va can bo phu trach.
- Bo sung du bao nhu cau dat san dua tren lich su, khung gio cao diem, mua giai dau va su kien cua truong.
- Hoan thien cau hinh trien khai san xuat bang Docker, CI/CD, monitoring, logging tap trung, sao luu du lieu dinh ky va kich ban khoi phuc khi co su co.
- Mo rong he thong theo huong multi-tenant neu can phuc vu nhieu co so, nhieu khu the thao hoac nhieu don vi quan ly doc lap.

### 18.4 Kha nang ap dung sau khi hoan thien

He thong hien tai da co nen tang tot de dua vao thu nghiem noi bo. Tuy nhien, de ap dung on dinh trong moi truong thuc te, can bo sung toi thieu cac thanh phan ve kiem thu, thong bao, audit log, backup du lieu va quy trinh van hanh. Khi cac han che tren duoc cai thien, TVU Sportify co the tro thanh mot he thong quan ly san the thao kha hoan chinh, giup nha truong tang tinh minh bach, giam sai sot khi xep lich, cai thien trai nghiem dat san va ho tro ra quyet dinh dua tren du lieu.

## 19. Goi y cau truc chuong bao cao khoa luan

### Chuong 1: Tong quan de tai

- Ly do chon de tai.
- Muc tieu de tai.
- Doi tuong va pham vi nghien cuu.
- Phuong phap thuc hien.
- Y nghia khoa hoc va thuc tien.

### Chuong 2: Co so ly thuyet va cong nghe

- Tong quan ve he thong quan ly dat lich.
- REST API.
- React.
- NestJS.
- MongoDB.
- JWT va RBAC.
- Mongoose va mo hinh document.

### Chuong 3: Phan tich va thiet ke he thong

- Khao sat hien trang.
- Yeu cau chuc nang.
- Yeu cau phi chuc nang.
- Tac nhan he thong.
- Use case.
- Thiet ke co so du lieu.
- Thiet ke kien truc.
- Thiet ke API.
- Thiet ke giao dien.

### Chuong 4: Cai dat he thong

- Moi truong phat trien.
- Cau truc source code.
- Cai dat backend.
- Cai dat frontend.
- Cac module chinh.
- Xu ly nghiep vu dat san va kiem tra xung dot.
- Xu ly xac thuc va phan quyen.
- Xu ly thanh toan.

### Chuong 5: Kiem thu va danh gia

- Ke hoach kiem thu.
- Cac truong hop kiem thu.
- Ket qua dat duoc.
- Danh gia uu diem.
- Han che.

### Chuong 6: Ket luan va huong phat trien

- Ket luan.
- Dong gop cua de tai.
- Kha nang ap dung.
- Huong phat trien trong tuong lai.

## 20. Ket luan

TVU Sportify la he thong web quan ly nha thi dau va dat san the thao duoc xay dung theo huong hien dai, tach rieng frontend va backend, co xac thuc, phan quyen, quan ly san, dat san, duyet lich, bao tri, doanh thu, voucher va lien he. He thong giai quyet cac van de thuong gap trong quan ly thu cong nhu trung lich, kho theo doi trang thai, kho thong ke va thieu minh bach trong quy trinh xu ly. Voi nen tang hien co, de tai co the tiep tuc phat trien thanh mot he thong quan ly van hanh san the thao hoan chinh cho moi truong dai hoc.

## 21. Tai lieu tham khao

[1] I. Sommerville, *Software Engineering*, 10th ed. Boston, MA, USA: Pearson, 2016.
[2] R. S. Pressman and B. R. Maxim, *Software Engineering: A Practitioner's Approach*, 9th ed. New York, NY, USA: McGraw-Hill, 2019.
[3] M. Fowler, *Patterns of Enterprise Application Architecture*. Boston, MA, USA: Addison-Wesley, 2002.
[4] NestJS, "NestJS Documentation," [Online]. Available: https://docs.nestjs.com. [Accessed: Jun. 22, 2026].
[5] Node.js, "Node.js Documentation," [Online]. Available: https://nodejs.org/docs. [Accessed: Jun. 22, 2026].
[6] Meta Platforms, Inc., "React Documentation," [Online]. Available: https://react.dev. [Accessed: Jun. 22, 2026].
[7] Vite, "Vite Guide," [Online]. Available: https://vite.dev/guide/. [Accessed: Jun. 22, 2026].
[8] Remix Software, Inc., "React Router Documentation," [Online]. Available: https://reactrouter.com. [Accessed: Jun. 22, 2026].
[9] Tailwind Labs, "Tailwind CSS Documentation," [Online]. Available: https://tailwindcss.com/docs. [Accessed: Jun. 22, 2026].
[10] MongoDB, Inc., "MongoDB Manual," [Online]. Available: https://www.mongodb.com/docs/manual/. [Accessed: Jun. 22, 2026].
[11] Mongoose, "Mongoose Documentation," [Online]. Available: https://mongoosejs.com/docs/. [Accessed: Jun. 22, 2026].
[12] Auth0, "Introduction to JSON Web Tokens," [Online]. Available: https://jwt.io/introduction. [Accessed: Jun. 22, 2026].
[13] Passport.js, "Passport.js Documentation," [Online]. Available: https://www.passportjs.org/docs/. [Accessed: Jun. 22, 2026].
[14] OWASP Foundation, "OWASP Top 10 Web Application Security Risks," [Online]. Available: https://owasp.org/www-project-top-ten/. [Accessed: Jun. 22, 2026].
[15] OWASP Foundation, "REST Security Cheat Sheet," [Online]. Available: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html. [Accessed: Jun. 22, 2026].
[16] Postman, "Postman Learning Center: API Testing and Collections," [Online]. Available: https://learning.postman.com/docs/. [Accessed: Jun. 22, 2026].
[17] MongoDB, Inc., "Schema Design Best Practices for Document Databases," [Online]. Available: https://www.mongodb.com/developer/products/mongodb/mongodb-schema-design-best-practices/. [Accessed: Jun. 22, 2026].
[18] ISO/IEC, *ISO/IEC 25010:2011 Systems and Software Engineering - Systems and Software Quality Requirements and Evaluation (SQuaRE) - System and Software Quality Models*. Geneva, Switzerland: International Organization for Standardization, 2011.
[19] Bo Thong tin va Truyen thong, *Tai lieu huong dan chuyen doi so trong co quan, to chuc va don vi su nghiep cong lap*. Viet Nam: Bo Thong tin va Truyen thong.
[20] Truong Dai hoc Tra Vinh, *Cac bieu mau, quy dinh va quy trinh thuc te ve dang ky, quan ly, su dung nha thi dau/co so the thao*. Tra Vinh, Viet Nam: Tai lieu khao sat noi bo.
