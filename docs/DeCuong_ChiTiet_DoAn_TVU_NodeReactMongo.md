# TRUONG DAI HOC TRA VINH

## KHOA KY THUAT VA CONG NGHE

# DE CUONG CHI TIET KHOA LUAN TOT NGHIEP

## NGANH CONG NGHE THONG TIN

## 1. Thong tin chung

| Noi dung | Thong tin |
| --- | --- |
| Ho va ten sinh vien | .............................................................. |
| Ma so sinh vien | 11012241 |
| Lop | .............................................................. |
| Nganh | Cong nghe thong tin |
| Khoa | Ky thuat va Cong nghe |
| Giang vien huong dan | .............................................................. |
| Ten de tai | Xay dung he thong quan ly nha thi dau va dat san the thao Dai hoc Tra Vinh |
| Ten san pham | TVU Sportify |
| Thoi gian thuc hien | 20/04/2026 - 28/06/2026 |

## 2. Ly do chon de tai

Nha thi dau va cac san the thao cua Truong Dai hoc Tra Vinh la nhom tai nguyen duoc su dung thuong xuyen cho hoc tap, ren luyen the chat, thi dau, sinh hoat cau lac bo va cac su kien cua nha truong. Neu viec quan ly lich san, tiep nhan yeu cau dat san, theo doi bao tri va tong hop doanh thu duoc thuc hien bang so ghi chep, dien thoai, tin nhan hoac file bang tinh rieng le thi de phat sinh cac van de nhu trung lich, thieu minh bach ve trang thai xu ly, kho tra cuu lich trong, kho thong ke tan suat su dung va kho quan ly du lieu tap trung.

Tu thuc te do, de tai "Xay dung he thong quan ly nha thi dau va dat san the thao Dai hoc Tra Vinh" duoc thuc hien nham so hoa quy trinh quan ly, dat lich va van hanh san the thao. He thong TVU Sportify giup nguoi dung xem thong tin san, xem timeline lich san, gui yeu cau dat san, doc tin tuc, gui lien he; dong thoi ho tro can bo quan ly xu ly phieu dat, bao tri, doanh thu, voucher, tin tuc, lien he va tai khoan nguoi dung tren mot nen tang tap trung.

## 3. Muc tieu cua de tai

### 3.1 Muc tieu tong quat

Xay dung he thong web TVU Sportify theo mo hinh client-server, su dung React/Vite cho frontend, NestJS cho backend API va MongoDB cho co so du lieu. He thong ho tro quan ly tap trung nha thi dau va san the thao, bao gom cong khai thong tin san, dat san truc tuyen, kiem tra lich trong, xet duyet lich, quan ly bao tri, doanh thu, voucher, tin tuc, lien he, thanh toan chuyen khoan demo va phan quyen theo vai tro.

### 3.2 Muc tieu cu the

1. Xay dung giao dien cong khai gom trang chu, danh sach san, chi tiet/dat san, tin tuc, chi tiet tin, gioi thieu, lien he, dang nhap/dang ky va lich su tai khoan.
2. Xay dung khu quan tri gom dashboard, quan ly san, phieu dat, xet duyet, bao tri, doanh thu, voucher, tin tuc, lien he va tai khoan.
3. Xay dung chuc nang xac thuc JWT, bam mat khau bang bcrypt va phan quyen theo vai tro admin, manager, requester.
4. Xay dung quy trinh dat san, kiem tra thoi gian hop le, khong cho dat lich trong qua khu, kiem tra xung dot voi booking va lich bao tri.
5. Xay dung quy trinh xet duyet phieu dat voi cac trang thai pending, approved, rejected va cancelled.
6. Xay dung module quan ly san/co so the thao gom khu vuc, loai san, suc chua, gia theo gio, hinh anh, trang thai va quan he san cha/con.
7. Xay dung module bao tri, doanh thu, voucher, tin tuc, lien he va dashboard thong ke.
8. Ho tro thanh toan chuyen khoan bang ma thanh toan dang TVUxxxxxxxx va webhook/kiem tra giao dich SePay o muc demo.
9. Tao bo du lieu mau, tai lieu huong dan chay demo va Postman collection de kiem thu API.

## 4. Doi tuong va pham vi nghien cuu

### 4.1 Doi tuong nghien cuu

1. Quy trinh quan ly nha thi dau va san the thao trong moi truong dai hoc.
2. Quy trinh dat san, kiem tra lich trong, xet duyet, huy/tu choi phieu dat.
3. Quy trinh quan ly bao tri, doanh thu, voucher, tin tuc va lien he.
4. Kien truc web client-server, REST API, JWT, RBAC, React, NestJS, MongoDB va Mongoose.

### 4.2 Doi tuong su dung

1. Nguoi dung cong khai: xem thong tin san, xem tin tuc, gui lien he va tao phieu dat san cong khai.
2. Requester: dang nhap, tao phieu dat san, xem lich su dat san va lich su lien he cua minh.
3. Manager: quan ly san, phieu dat, xet duyet, bao tri, doanh thu, voucher, tin tuc, lien he va dashboard.
4. Admin: co quyen cua manager va duoc quan ly tai khoan, vai tro, trang thai va xoa tai khoan.

### 4.3 Pham vi chuc nang

He thong tap trung vao cac chuc nang da xay dung trong source code:

1. Xac thuc, dang ky, dang nhap va lay thong tin nguoi dung hien tai.
2. Quan ly nguoi dung, vai tro va trang thai tai khoan.
3. Quan ly san/co so the thao va API cong khai danh sach san.
4. Dat san cong khai/noi bo, timeline lich san, availability, xet duyet va cap nhat phieu dat.
5. Kiem tra xung dot lich theo booking pending/approved, bao tri scheduled/in_progress va quan he san cha/con.
6. Quan ly bao tri san.
7. Quan ly doanh thu va tong hop doanh thu.
8. Quan ly voucher va kiem tra tinh hop le cua voucher.
9. Quan ly tin tuc, danh muc tin tuc va hien thi tin cong khai.
10. Quan ly yeu cau lien he, tra cuu yeu cau va lich su lien he.
11. Ho tro thanh toan chuyen khoan va webhook SePay.

### 4.4 Gioi han de tai

1. Chua co ung dung mobile native.
2. Chua tich hop cong thanh toan truc tuyen hoan chinh nhu VNPAY, MoMo hoac Stripe.
3. Chua co module audit log rieng cho moi thao tac quan tri.
4. Chua co module thiet bi/tai san doc lap; trang facilities/equipment hien tap trung quan ly san/co so the thao.
5. Chua co thong bao email, SMS hoac Zalo tu dong day du.
6. Chua co chuc nang xuat bao cao Excel/PDF truc tiep tu giao dien.
7. Kiem thu tu dong chua day du, hien chu yeu kiem thu bang Postman va giao dien.

## 5. Noi dung thuc hien

### 5.1 Khao sat va phan tich yeu cau

1. Khao sat hien trang quan ly nha thi dau/san the thao va cac van de cua cach quan ly thu cong.
2. Xac dinh nhom nguoi dung, vai tro va quyen han.
3. Dac ta yeu cau chuc nang, phi chuc nang va cac quy tac nghiep vu cot loi.
4. Phan tich cac luong chinh: xem san, dat san, kiem tra lich trong, duyet/tu choi/huy lich, bao tri, doanh thu, voucher, tin tuc, lien he va thanh toan.

### 5.2 Phan tich va thiet ke he thong

1. Thiet ke kien truc client-server voi frontend React, backend NestJS va MongoDB.
2. Thiet ke REST API voi prefix /api va tach API cong khai/noi bo.
3. Thiet ke co so du lieu MongoDB/Mongoose gom users, facilities, bookings, maintenance, revenue, vouchers, contact requests, news categories va news articles.
4. Thiet ke phan quyen RBAC gom public user, requester, manager va admin.
5. Thiet ke giao dien public site va dashboard quan tri.

### 5.3 Xay dung he thong

1. Cai dat backend NestJS, cau hinh MongoDB, ValidationPipe, CORS, JWT va guard phan quyen.
2. Xay dung cac module backend: AuthModule, UsersModule, FacilitiesModule, BookingsModule, MaintenanceModule, RevenueModule, VouchersModule, ContactsModule, NewsModule, HealthModule va SeedModule.
3. Xay dung logic dat san, kiem tra xung dot, timeline lich san, ghep cap phieu phu hop, tinh tien, ap dung voucher va sinh ma thanh toan.
4. Cai dat frontend React/Vite voi React Router, AuthContext, api client, cac component dung chung va cac page chuc nang.
5. Bo sung du lieu mau, hinh anh, Postman collection va tai lieu huong dan demo.

### 5.4 Kiem thu va hoan thien

1. Kiem thu API bang Postman theo tung nhom chuc nang.
2. Kiem thu cac luong nghiep vu tren giao dien public va admin.
3. Kiem thu cac truong hop loi: trung lich, dat lich qua khu, san bao tri, voucher het han, tai khoan bi khoa va truy cap sai quyen.
4. Tinh chinh giao dien, du lieu demo va tai lieu thuyet minh.

## 6. Phuong phap thuc hien

1. Phuong phap nghien cuu tai lieu: tim hieu ve he thong thong tin quan ly, dat lich tai nguyen, REST API, JWT, RBAC, React, NestJS, MongoDB va Mongoose.
2. Phuong phap khao sat thuc te: xac dinh nhu cau quan ly san the thao, nguoi dat san va can bo quan ly trong moi truong dai hoc.
3. Phuong phap phan tich thiet ke huong chuc nang: xac dinh tac nhan, use case, luong nghiep vu, collection du lieu va API.
4. Phuong phap phat trien lap tien: xay dung tung module, tich hop frontend-backend, kiem thu va dieu chinh theo ket qua demo.
5. Phuong phap kiem thu hop den: kiem tra dau vao/dau ra cua API va giao dien theo kich ban nghiep vu.

## 7. Cong nghe va cong cu su dung

| Nhom | Cong nghe/cong cu |
| --- | --- |
| Ngon ngu | TypeScript, JavaScript/JSX |
| Frontend | React 18, Vite 5, React Router DOM 6, CSS tuy bien, Tailwind/PostCSS/Autoprefixer, Fetch API |
| Backend | Node.js, NestJS 10, Mongoose 8, Passport JWT, @nestjs/jwt, bcrypt, class-validator, class-transformer |
| Co so du lieu | MongoDB local hoac MongoDB Atlas, database mac dinh tvugym |
| Xac thuc va phan quyen | JWT, RBAC theo vai tro admin/manager/requester |
| Thanh toan demo | Ma thanh toan chuyen khoan, SePay webhook/check transaction |
| Cong cu phat trien | Visual Studio Code, Git/GitHub, npm, Postman |
| Tai lieu/mo hinh | Markdown, PlantUML/draw.io, DBML |

## 8. Ket qua du kien

1. Hoan thanh he thong TVU Sportify gom frontend, backend va co so du lieu.
2. Co giao dien public cho nguoi dung xem san, dat san, xem tin tuc, lien he va theo doi lich su.
3. Co khu quan tri cho admin/manager quan ly san, phieu dat, xet duyet, bao tri, doanh thu, voucher, tin tuc, lien he va tai khoan.
4. Co backend REST API NestJS, ket noi MongoDB va phan quyen JWT/RBAC.
5. Co co che kiem tra xung dot lich va bao tri truoc khi tao/duyet phieu dat.
6. Co module thanh toan chuyen khoan demo bang ma thanh toan va webhook SePay.
7. Co bo du lieu mau, Postman collection, huong dan chay demo va tai lieu phan tich/thiet ke.
8. Co bao cao do an, slide, poster va ban PDF phuc vu bao ve.

## 9. Du kien cau truc co so du lieu

| Collection | Noi dung quan ly |
| --- | --- |
| users | Tai khoan, mat khau da bam, vai tro, trang thai |
| facilities | San/co so the thao, khu vuc, loai san, gia, trang thai, san cha/con |
| bookings | Phieu dat san, nguoi dat, thoi gian, trang thai xu ly, thong tin thanh toan |
| maintenance | Lich bao tri san, thoi gian, trang thai va ghi chu |
| revenue | Doanh thu theo danh muc, so tien va ngay phat sinh |
| vouchers | Ma giam gia, phan tram giam, hieu luc, gioi han su dung |
| contactrequests | Yeu cau lien he, tep dinh kem, trang thai, phan hoi |
| newscategories | Danh muc tin tuc, slug, trang thai va thu tu |
| newsarticles | Bai viet tin tuc, slug, danh muc, noi dung, trang thai, tin noi bat |

## 10. Ke hoach thuc hien

| Tuan | Thoi gian | Noi dung cong viec | San pham/ket qua |
| --- | --- | --- | --- |
| 1 | 20/04/2026 - 26/04/2026 | Xac dinh de tai, thu thap tai lieu nen, lap de cuong so bo. | De cuong ban dau |
| 2 | 27/04/2026 - 03/05/2026 | Khao sat nghiep vu, xac dinh doi tuong su dung va yeu cau. | Tai lieu yeu cau |
| 3 | 04/05/2026 - 10/05/2026 | Phan tich use case, luong dat san, xet duyet, bao tri, lien he va thanh toan. | Tai lieu phan tich |
| 4 | 11/05/2026 - 17/05/2026 | Thiet ke kien truc, CSDL MongoDB, REST API va phan quyen RBAC. | Ban thiet ke he thong |
| 5 | 18/05/2026 - 24/05/2026 | Khoi tao backend NestJS, auth JWT, users va facilities. | Backend nen |
| 6 | 25/05/2026 - 31/05/2026 | Xay dung bookings, availability, timeline, xet duyet, bao tri va kiem tra xung dot. | Logic dat san cot loi |
| 7 | 01/06/2026 - 07/06/2026 | Xay dung frontend public va admin: trang chu, san, dat san, dang nhap, dashboard, approvals. | Giao dien module chinh |
| 8 | 08/06/2026 - 14/06/2026 | Bo sung revenue, voucher, contact, news, thanh toan chuyen khoan va SePay webhook/check. | Chuc nang mo rong |
| 9 | 15/06/2026 - 21/06/2026 | Kiem thu tich hop, sua loi, tinh chinh responsive, bo sung du lieu demo va Postman. | Ban demo hoan thien |
| 10 | 22/06/2026 - 28/06/2026 | Hoan thien tai lieu, bao cao, slide, poster, tap duyet bao ve va nop san pham. | San pham nop cuoi |

## 11. Bo cuc bao cao du kien

### Chuong 1. Tong quan de tai

Trinh bay ly do chon de tai, muc tieu, doi tuong, pham vi, phuong phap thuc hien va y nghia cua de tai.

### Chuong 2. Co so ly thuyet va cong nghe lien quan

Trinh bay cac kien thuc ve he thong thong tin quan ly, dat lich tai nguyen, kien truc client-server, REST API, JWT, RBAC, React, NestJS, MongoDB va Mongoose.

### Chuong 3. Phan tich va thiet ke he thong

Trinh bay hien trang, yeu cau chuc nang/phi chuc nang, tac nhan, use case, luong nghiep vu, thiet ke co so du lieu, thiet ke API, giao dien va phan quyen.

### Chuong 4. Cai dat va xay dung chuong trinh

Trinh bay moi truong cai dat, cau truc source code, cac module backend/frontend, xu ly nghiep vu dat san, kiem tra xung dot, thanh toan, voucher, tin tuc va lien he.

### Chuong 5. Kiem thu, danh gia va huong phat trien

Trinh bay ke hoach kiem thu, kich ban kiem thu, ket qua dat duoc, han che hien tai va huong phat trien tiep theo.

## 12. Tai lieu tham khao

[1] I. Sommerville, *Software Engineering*, 10th ed. Boston, MA, USA: Pearson, 2016.

[2] R. S. Pressman and B. R. Maxim, *Software Engineering: A Practitioner's Approach*, 9th ed. New York, NY, USA: McGraw-Hill, 2019.

[3] NestJS, "NestJS Documentation," [Online]. Available: https://docs.nestjs.com. [Accessed: Jun. 22, 2026].

[4] Node.js, "Node.js Documentation," [Online]. Available: https://nodejs.org/docs. [Accessed: Jun. 22, 2026].

[5] Meta Platforms, Inc., "React Documentation," [Online]. Available: https://react.dev. [Accessed: Jun. 22, 2026].

[6] Vite, "Vite Guide," [Online]. Available: https://vite.dev/guide/. [Accessed: Jun. 22, 2026].

[7] Remix Software, Inc., "React Router Documentation," [Online]. Available: https://reactrouter.com. [Accessed: Jun. 22, 2026].

[8] MongoDB, Inc., "MongoDB Manual," [Online]. Available: https://www.mongodb.com/docs/manual/. [Accessed: Jun. 22, 2026].

[9] Mongoose, "Mongoose Documentation," [Online]. Available: https://mongoosejs.com/docs/. [Accessed: Jun. 22, 2026].

[10] OWASP Foundation, "OWASP Top 10 Web Application Security Risks," [Online]. Available: https://owasp.org/www-project-top-ten/. [Accessed: Jun. 22, 2026].

[11] Postman, "Postman Learning Center: API Testing and Collections," [Online]. Available: https://learning.postman.com/docs/. [Accessed: Jun. 22, 2026].

[12] Truong Dai hoc Tra Vinh, *Cac bieu mau, quy dinh va quy trinh thuc te ve dang ky, quan ly, su dung nha thi dau/co so the thao*. Tra Vinh, Viet Nam: Tai lieu khao sat noi bo.

## 13. Xac nhan

Vinh Long, ngay ..... thang ..... nam 2026

| Giang vien huong dan | Sinh vien thuc hien |
| --- | --- |
|  |  |
|  |  |
| .............................................................. | .............................................................. |
