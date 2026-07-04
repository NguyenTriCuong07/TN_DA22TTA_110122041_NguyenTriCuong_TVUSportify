# Mo ta giao dien cac trang he thong TVU Sportify

Tai lieu nay dung de ho tro viet bao cao va chen anh minh hoa giao dien. Moi trang duoc mo ta theo cac muc: muc dich, doi tuong su dung, bo cuc, chuc nang chinh va goi y anh chup.

## 1. Tong quan bo cuc giao dien

He thong TVU Sportify co hai nhom giao dien chinh:

- **Giao dien public**: danh cho nguoi dung cong khai, sinh vien, can bo, khach dat san. Nhom nay gom trang chu, trang san, dat san, tin tuc, gioi thieu, lien he, dang nhap va lich su tai khoan.
- **Giao dien dashboard/admin**: danh cho admin va manager. Nhom nay gom dashboard, quan ly san, quan ly phieu dat, duyet lich, quan ly tin tuc, quan ly tai khoan, bao cao thong ke, ma giam gia va lien he.

Ve dieu huong, public dung header ngang, logo TVU Sportify, menu chinh va nut dang nhap/dang xuat. Dashboard dung sidebar ben trai, topbar va vung noi dung o ben phai.

## 2. Nhom trang public

### 2.1 Trang chu

| Thong tin | Noi dung |
| --- | --- |
| Route | `/` |
| Component | `PublicHome.jsx` |
| Doi tuong | Public, requester, admin/manager neu truy cap public |
| Muc dich | Gioi thieu tong quan he thong TVU Sportify va dieu huong nhanh den cac chuc nang chinh |

#### Bo cuc

- **Header**: logo TVU Sportify, menu dieu huong den San, Tin tuc, Ve chung toi, Lien he, Dang nhap/Dang xuat.
- **Hero/Gioi thieu nhanh**: truyen tai thong diep ve he thong quan ly san the thao va dat san truc tuyen.
- **Khu vuc noi dung chinh**: gioi thieu loi ich, chuc nang noi bat va cac diem manh cua he thong.
- **Nut dieu huong nhanh**: dan den trang danh sach san hoac dat san.
- **Footer**: thong tin he thong, lien ket va thong tin lien he co ban.

#### Chuc nang chinh

- Cho nguoi dung nam tong quan ve he thong.
- Dieu huong nhanh den trang san de xem lich va dat san.
- Dieu huong den trang tin tuc, lien he, gioi thieu.
- Hien thi trang thai dang nhap va nut dang xuat neu nguoi dung da dang nhap.

#### Goi y anh chup

- Chup toan bo phan hero dau trang de minh hoa trang chu.
- Chup them mot anh phan cac khoi gioi thieu/chuc nang noi bat neu bao cao co muc mo ta giao dien public.

### 2.2 Trang danh sach san

| Thong tin | Noi dung |
| --- | --- |
| Route | `/san` |
| Component | `PublicCourtsPage.jsx` |
| Doi tuong | Public, requester |
| Muc dich | Hien thi danh sach san dang hoat dong, tim kiem/loc san va xem timeline lich san |

#### Bo cuc

- **Header public**: menu chinh cua he thong.
- **Khu vuc timeline lich san**: hien thi lich dat san theo ngay, tuan hoac thang.
- **Bo loc timeline**: loc theo tat ca, san nguyen, san ghep, bong da, pickleball, cau long, bong chuyen.
- **O tim kiem timeline**: tim san theo ten hoac noi dung lien quan.
- **Bo loc loai san**: danh sach loai san o ben trai hoac khu vuc loc.
- **Danh sach san**: cac the san gom anh/ky hieu, ten san, vi tri, loai san, suc chua, gia tien va nut chon san.
- **Khu vuc chon san con**: neu la nhom san gom nhieu san thanh phan, he thong hien nut chon san con.

#### Chuc nang chinh

- Lay danh sach san active tu API public.
- Loc san theo loai.
- Sap xep san theo gia tang dan/giam dan.
- Gom nhom san bong da 5 nguoi, cau long, pickleball de nguoi dung de chon.
- Xem timeline lich san theo ngay/tuan/thang.
- Mo modal chi tiet khi chon mot khung gio da co lich.
- Chon san de xem chi tiet hoac dat san.

#### Goi y anh chup

- Chup anh danh sach san co bo loc loai san va mot vai the san.
- Chup anh timeline lich san co cac block da dat.
- Chup anh modal chi tiet lich da dat.
- Neu co nhom san con, chup anh khu vuc nut "Chon san" va danh sach san thanh phan.

### 2.3 Trang chi tiet san

| Thong tin | Noi dung |
| --- | --- |
| Route | `/san/:facilityId` |
| Component | `PublicCourtsPage.jsx` |
| Doi tuong | Public, requester |
| Muc dich | Hien thi thong tin chi tiet cua mot san va dieu huong sang dat san |

#### Bo cuc

- **Thong tin san**: ten san, loai san, khu vuc, dia chi, suc chua, gia theo gio.
- **Anh/khung minh hoa san**: hinh anh upload hoac hinh dai dien theo loai san.
- **Thong tin lien quan**: trang thai san, goi y thoi gian, san lien quan neu co.
- **Nut dat san**: dieu huong sang route `/san/:facilityId/dat-san`.

#### Chuc nang chinh

- Hien thi thong tin chi tiet lay tu API public facilities.
- Cho phep nguoi dung xem lai gia va dieu kien truoc khi dat.
- Dieu huong sang form dat san voi san da chon.

#### Goi y anh chup

- Chup phan thong tin chi tiet san gom ten san, gia va nut dat san.
- Neu co anh san that, chup kem vung anh de bao cao truc quan hon.

### 2.4 Trang dat san

| Thong tin | Noi dung |
| --- | --- |
| Route | `/san/:facilityId/dat-san` |
| Component | `PublicCourtsPage.jsx` |
| Doi tuong | Public, requester |
| Muc dich | Cho phep nguoi dung tao phieu dat san truc tuyen |

#### Bo cuc

- **Form thong tin nguoi dat**: ho ten, so dien thoai, email.
- **Form thong tin dat san**: ngay, khung gio, muc dich, loai yeu cau, ghi chu.
- **Khu vuc ma giam gia**: nhap voucher va nut ap dung.
- **Tom tat gia**: gia san, phu thu neu co, giam gia va tong thanh tien.
- **Hinh thuc thanh toan**: chuyen khoan ngan hang hoac thanh toan truc tiep.
- **Thong tin chuyen khoan**: ma thanh toan, toan bo so tien can thanh toan, ngan hang, so tai khoan, chu tai khoan, QR neu co.
- **The thong tin san**: ten san, ngay nhan san, gio choi, loai san va cac luu y.

#### Chuc nang chinh

- Kiem tra lich trong truoc khi tao phieu.
- Tao phieu dat san public.
- Ap dung voucher hop le.
- Tinh tong tien; nguoi dung chon thanh toan toan bo bang chuyen khoan hoac thanh toan truc tiep tai san.
- Sinh ma thanh toan khi chon chuyen khoan.
- Kiem tra thanh toan qua SePay neu co cau hinh.

#### Goi y anh chup

- Chup anh toan bo form dat san.
- Chup rieng khung tom tat gia va hinh thuc thanh toan.
- Chup man hinh hien ma thanh toan/QR sau khi gui phieu dat san.

### 2.5 Trang tin tuc

| Thong tin | Noi dung |
| --- | --- |
| Route | `/tin-tuc` |
| Component | `NewsPage.jsx` |
| Doi tuong | Public |
| Muc dich | Hien thi danh sach tin tuc, thong bao, su kien, bao tri va quy dinh su dung |

#### Bo cuc

- **Header public**.
- **Khu vuc tieu de trang tin**: gioi thieu noi dung trang.
- **Bo loc/danh muc tin**: loc theo danh muc neu co.
- **Danh sach bai viet**: the tin gom tieu de, danh muc, ngay dang, tom tat, anh dai dien.
- **Tin noi bat/quan trong**: cac bai viet co danh dau featured/important.

#### Chuc nang chinh

- Lay danh sach tin published tu API public.
- Lay danh muc active.
- Loc/tim tin theo danh muc hoac tu khoa.
- Dieu huong den trang chi tiet tin.
- Fallback sang `newsStore.js` neu API khong kha dung.

#### Goi y anh chup

- Chup trang danh sach tin co nhieu bai viet.
- Chup khu vuc danh muc/tin noi bat neu co.

### 2.6 Trang chi tiet tin tuc

| Thong tin | Noi dung |
| --- | --- |
| Route | `/tin-tuc/:identifier` |
| Component | `NewsDetailPage.jsx` |
| Doi tuong | Public |
| Muc dich | Hien thi noi dung chi tiet cua mot bai viet |

#### Bo cuc

- **Nut quay lai tin tuc**.
- **Header bai viet**: danh muc, tieu de, ngay dang, nhan tin noi bat/quan trong.
- **Anh dai dien**.
- **Noi dung bai viet**: cac doan noi dung duoc tach thanh doan van.
- **Tin tuc khac**: danh sach bai lien quan hoac bai moi khac.

#### Chuc nang chinh

- Lay bai viet theo slug hoac id.
- Hien thi bai viet published.
- Hien thi thong bao khong tim thay neu bai viet khong ton tai hoac bi an.
- Hien thi tin lien quan.

#### Goi y anh chup

- Chup anh phan tieu de bai viet va anh dai dien.
- Chup them phan noi dung bai viet va tin lien quan.

### 2.7 Trang ve chung toi

| Thong tin | Noi dung |
| --- | --- |
| Route | `/ve-chung-toi` |
| Component | `AboutPage.jsx` |
| Doi tuong | Public |
| Muc dich | Gioi thieu ve he thong, muc tieu van hanh va gia tri mang lai |

#### Bo cuc

- **Hero gioi thieu**: tieu de lon va thong diep chinh.
- **Thong ke/tom tat gia tri**: cac chi so hoac loi ich noi bat.
- **Khoi cau chuyen/gia tri**: ly do hinh thanh he thong, cach he thong ho tro quan ly san.
- **Quy trinh hoat dong**: cac buoc tu xem san, dat san den quan ly van hanh.
- **Loi keu goi hanh dong**: dieu huong sang trang san hoac lien he.

#### Chuc nang chinh

- Truyen tai muc dich va y nghia cua TVU Sportify.
- Giai thich quy trinh so hoa dat san va quan ly nha thi dau.
- Dieu huong nguoi dung den trang dat san/lien he.

#### Goi y anh chup

- Chup phan hero trang Ve chung toi.
- Chup phan quy trinh hoat dong hoac cac the gia tri.

### 2.8 Trang lien he

| Thong tin | Noi dung |
| --- | --- |
| Route | `/lien-he` |
| Component | `ContactPage.jsx` |
| Doi tuong | Public, requester |
| Muc dich | Cho phep nguoi dung gui yeu cau ho tro va tra cuu trang thai xu ly |

#### Bo cuc

- **Hero ho tro**: gioi thieu kenh lien he.
- **Thong tin lien he**: dia chi, so dien thoai, email, thoi gian ho tro.
- **Form gui yeu cau**: ho ten, email, dien thoai, don vi, chu de, loai yeu cau, noi dung.
- **Khu vuc upload/dinh kem**: gui tep ho tro neu can.
- **Dieu khoan xac nhan**: nguoi dung chap nhan dieu kien gui lien he.
- **Tra cuu yeu cau**: nhap thong tin de xem lai yeu cau da gui.
- **FAQ/Ban do**: giai dap cau hoi thuong gap va thong tin vi tri.

#### Chuc nang chinh

- Gui yeu cau lien he public.
- Tao ma yeu cau `requestCode`.
- Dinh kem tep dang data URL.
- Tra cuu yeu cau da gui.
- Hien trang thai xu ly: new, processing, responded, completed.

#### Goi y anh chup

- Chup form gui lien he.
- Chup khu vuc tra cuu va ket qua tra cuu.
- Chup phan thong tin lien he/FAQ.

### 2.9 Trang dang nhap/dang ky

| Thong tin | Noi dung |
| --- | --- |
| Route | `/login` |
| Component | `LoginScreen.jsx` |
| Doi tuong | Public, requester, admin, manager |
| Muc dich | Cho phep nguoi dung dang nhap hoac dang ky tai khoan requester |

#### Bo cuc

- **Khung form trung tam**: form dang nhap/dang ky.
- **Tab dang nhap/dang ky**.
- **Chon loai tai khoan**: nguoi dung hoac can bo theo tham so URL.
- **Input username/password**.
- **Thong bao loi/thanh cong**.

#### Chuc nang chinh

- Dang nhap bang username/password.
- Dang ky tai khoan requester.
- Luu token vao localStorage sau khi dang nhap.
- Dieu huong requester ve trang san.
- Dieu huong admin/manager vao dashboard.

#### Goi y anh chup

- Chup man hinh dang nhap.
- Chup tab dang ky tai khoan nguoi dat san.

### 2.10 Trang lich su tai khoan

| Thong tin | Noi dung |
| --- | --- |
| Route | `/tai-khoan/lich-su` |
| Component | `UserActivityPage.jsx` |
| Doi tuong | Requester |
| Muc dich | Cho requester xem lai lich su dat san va lien he cua minh |

#### Bo cuc

- **Header public**.
- **Khu vuc thong tin tai khoan**.
- **Danh sach lich su dat san**: san, ngay gio, trang thai, thanh toan.
- **Danh sach yeu cau lien he**: ma yeu cau, chu de, trang thai xu ly.
- **Chi tiet/ghi chu**: thong tin bo sung cua tung ban ghi.

#### Chuc nang chinh

- Lay booking cua user dang dang nhap qua `/api/bookings/me/history`.
- Lay lich su lien he cua user qua API contact history.
- Hien trang thai phieu dat va trang thai lien he.
- Cho nguoi dung theo doi tien do xu ly.

#### Goi y anh chup

- Chup danh sach lich su dat san.
- Chup phan lich su lien he neu co du lieu.

## 3. Nhom trang dashboard/admin

### 3.1 Bo cuc dashboard admin

| Thong tin | Noi dung |
| --- | --- |
| Route goc | `/app` |
| Component layout | `Layout.jsx`, `Sidebar.jsx`, `TopBar.jsx` |
| Doi tuong | Admin, manager |
| Muc dich | Cung cap khu vuc quan tri noi bo cho can bo van hanh |

#### Bo cuc chung

- **Sidebar trai**: logo, ten he thong, menu chuc nang.
- **TopBar**: tieu de trang, thong tin nguoi dang nhap, nut dang xuat.
- **Vung noi dung chinh**: hien thi tung trang quan tri.
- **Menu theo role**:
  - Admin: Dashboard, San, Quan ly phieu dat, Duyet lich, Tin tuc, Quan ly tai khoan, Bao cao thong ke, Ma giam gia, Lien he.
  - Manager: Dashboard, San, Quan ly phieu dat, Duyet lich, Tin tuc, Bao cao thong ke, Lien he.

#### Goi y anh chup

- Chup man hinh dashboard co sidebar va topbar.
- Chup sidebar khi dang nhap bang admin de minh hoa phan quyen menu.

### 3.2 Trang Dashboard

| Thong tin | Noi dung |
| --- | --- |
| Route | `/app` |
| Component | `DashboardPage.jsx` |
| Doi tuong | Admin, manager |
| Muc dich | Tong hop nhanh tinh hinh dat san, doanh thu va hoat dong trong thang |

#### Bo cuc

- **Bieu do trang thai phieu dat**: pending, approved, rejected, cancelled.
- **Bieu do xu huong 7 ngay**: so luot dat san theo ngay.
- **Thong bao moi**: phieu dat gan nhat.
- **Cac the tong quan**: tong phieu trong thang, phieu da duyet, doanh thu thang, doanh thu hom nay.
- **Top san theo so luot dat**.
- **Doanh thu theo gio**.
- **Bang top khung gio nong**.
- **Bang top khach hang dat san nhieu**.
- **Bang doanh thu 7 ngay gan nhat**.

#### Chuc nang chinh

- Lay bookings va facilities tu API.
- Tinh doanh thu dat san tu booking approved va gia san.
- Thong ke top san, top khung gio, top khach hang.
- Ho tro manager/admin nam nhanh tinh hinh van hanh.

#### Goi y anh chup

- Chup toan man hinh dashboard phan tren.
- Chup them khu vuc top san/top khung gio neu muon minh hoa bao cao thong ke.

### 3.3 Trang quan ly san

| Thong tin | Noi dung |
| --- | --- |
| Route | `/app/equipment` |
| Component | `EquipmentPage.jsx` |
| Doi tuong | Admin, manager |
| Muc dich | Quan ly danh muc san the thao va trang thai van hanh |

#### Bo cuc

- **Khu vuc thong ke/tong quan san**.
- **Bo loc danh sach san**: theo ten, loai, khu vuc, trang thai.
- **Bang danh sach san**: ten san, loai san, khu vuc, gia, suc chua, trang thai.
- **Form them/cap nhat san**.
- **Khu vuc chon anh/trang thai/quan he san cha-con**.
- **Nut thao tac**: them, sua, xoa.

#### Chuc nang chinh

- Them san moi.
- Cap nhat thong tin san.
- Xoa san.
- Cap nhat gia theo gio.
- Cap nhat trang thai active/maintenance/inactive.
- Cau hinh san cha/con phuc vu kiem tra xung dot.

#### Goi y anh chup

- Chup bang danh sach san.
- Chup form them/sua san.
- Chup khu vuc quan he san cha/con neu co.

### 3.4 Trang quan ly phieu dat

| Thong tin | Noi dung |
| --- | --- |
| Route | `/app/booking` |
| Component | `BookingPage.jsx` |
| Doi tuong | Admin, manager |
| Muc dich | Quan ly toan bo phieu dat san trong he thong |

#### Bo cuc

- **Bo loc phieu dat**: trang thai, san, nguoi dat, muc dich, khoang ngay.
- **Bang danh sach phieu**: nguoi dat, san, thoi gian, muc dich, trang thai, thanh toan.
- **Chi tiet/cap nhat phieu**: form sua thong tin phieu.
- **Nut thao tac**: cap nhat, huy, xem chi tiet.

#### Chuc nang chinh

- Xem danh sach phieu dat.
- Loc phieu theo nhieu tieu chi.
- Cap nhat thong tin phieu.
- Huy phieu.
- Theo doi trang thai thanh toan.

#### Goi y anh chup

- Chup bang phieu dat co bo loc.
- Chup form chi tiet/cap nhat phieu dat.

### 3.5 Trang duyet lich

| Thong tin | Noi dung |
| --- | --- |
| Route | `/app/approvals` |
| Component | `ApprovalsPage.jsx` |
| Doi tuong | Admin, manager |
| Muc dich | Xu ly cac phieu dat dang cho duyet va ghep san ghep |

#### Bo cuc

- **Danh sach phieu cho duyet**.
- **Thong tin nguoi dat va san**.
- **Trang thai thanh toan**.
- **Nut duyet/tu choi**.
- **Khu vuc ghi chu ly do**.
- **Chuc nang ghep san ghep**: chon hai phieu cung san, cung gio.

#### Chuc nang chinh

- Phe duyet phieu dat hop le.
- Tu choi phieu dat va ghi ly do.
- Backend kiem tra lai xung dot truoc khi duyet.
- Tu dong tu choi cac phieu pending trung khung gio sau khi mot phieu duoc duyet.
- Ghep hai doi san ghep.

#### Goi y anh chup

- Chup danh sach phieu cho duyet.
- Chup thao tac duyet/tu choi.
- Chup giao dien ghep san ghep neu co du lieu.

### 3.6 Trang quan ly tin tuc

| Thong tin | Noi dung |
| --- | --- |
| Route | `/app/news` |
| Component | `NewsManagementPage.jsx` |
| Doi tuong | Admin, manager |
| Muc dich | Quan ly danh muc va bai viet tin tuc hien thi tren public |

#### Bo cuc

- **Khu vuc quan ly danh muc**: ten, slug, mo ta, trang thai, thu tu.
- **Bang danh sach bai viet**: tieu de, danh muc, trang thai, ngay xuat ban, featured/important.
- **Form tao/cap nhat bai viet**: tieu de, slug, danh muc, tom tat, noi dung, anh, trang thai.
- **Nut thao tac**: tao, sua, xoa, an/hien.

#### Chuc nang chinh

- Tao danh muc tin tuc.
- Cap nhat/an danh muc.
- Tao bai viet draft/published/hidden.
- Danh dau tin noi bat hoặc tin quan trong.
- Xoa bai viet/danh muc theo phan quyen.
- Dong bo voi trang tin tuc public.

#### Goi y anh chup

- Chup man hinh quan ly danh muc va bai viet.
- Chup form tao/sua bai viet.

### 3.7 Trang quan ly tai khoan

| Thong tin | Noi dung |
| --- | --- |
| Route | `/app/users` |
| Component | `UsersPage.jsx` |
| Doi tuong | Admin |
| Muc dich | Quan ly tai khoan va phan quyen nguoi dung |

#### Bo cuc

- **Bo loc tai khoan**: vai tro, trang thai, tu khoa.
- **Bang danh sach user**: username, role, trang thai.
- **Form tao tai khoan**.
- **Nut cap nhat role/trang thai/xoa**.

#### Chuc nang chinh

- Tao tai khoan noi bo.
- Cap nhat role admin/manager/requester.
- Khoa hoac mo khoa tai khoan.
- Xoa tai khoan.
- Loc danh sach theo role va trang thai.

#### Goi y anh chup

- Chup bang danh sach tai khoan.
- Chup form tao tai khoan hoac khu vuc cap nhat role.

### 3.8 Trang bao cao thong ke

| Thong tin | Noi dung |
| --- | --- |
| Route | `/app/analytics` |
| Component | `AnalyticsPage.jsx` |
| Doi tuong | Admin, manager |
| Muc dich | Phan tich du lieu dat san, doanh thu va hieu suat khai thac |

#### Bo cuc

- **Khu vuc bo loc thoi gian**.
- **Cac the chi so tong quan**.
- **Bieu do/khung thong ke doanh thu**.
- **Thong ke theo san, khung gio, nguoi dat**.
- **Bang du lieu chi tiet**.

#### Chuc nang chinh

- Tong hop doanh thu.
- Phan tich so luot dat san.
- Xem san duoc khai thac nhieu.
- Xem khung gio cao diem.
- Ho tro can bo dua ra quyet dinh van hanh.

#### Goi y anh chup

- Chup man hinh tong quan bao cao.
- Chup bieu do hoặc bang thong ke noi bat.

### 3.9 Trang ma giam gia

| Thong tin | Noi dung |
| --- | --- |
| Route | `/app/other/vouchers` |
| Component | `OtherManagementPage.jsx` |
| Doi tuong | Admin |
| Muc dich | Quan ly voucher/ma giam gia ap dung khi dat san |

#### Bo cuc

- **Tab Ma giam gia** trong nhom Khac.
- **Thong ke voucher**: tong so, active, inactive/expired.
- **Form tao/cap nhat voucher**: code, phan tram giam, ngay bat dau, ngay ket thuc, gioi han, trang thai, ghi chu.
- **Bang danh sach voucher**.
- **Nut sua/xoa**.

#### Chuc nang chinh

- Tao voucher moi.
- Cap nhat thoi gian hieu luc.
- Cap nhat phan tram giam.
- Theo doi so luot da dung.
- Xoa voucher.

#### Goi y anh chup

- Chup tab ma giam gia gom form va bang voucher.
- Chup mot voucher active va mot voucher expired/inactive neu co.

### 3.10 Trang quan ly lien he

| Thong tin | Noi dung |
| --- | --- |
| Route | `/app/other/contacts` |
| Component | `OtherManagementPage.jsx` |
| Doi tuong | Admin, manager |
| Muc dich | Tiep nhan va xu ly yeu cau lien he tu nguoi dung |

#### Bo cuc

- **Tab Lien he** trong nhom Khac.
- **Thong ke trang thai yeu cau**: new, processing, responded, completed.
- **Bang danh sach yeu cau**: ma yeu cau, nguoi gui, lien he, chu de, trang thai.
- **Modal/khung chi tiet yeu cau**: noi dung, dinh kem, phan hoi.
- **Form cap nhat xu ly**: trang thai, response, handledBy.

#### Chuc nang chinh

- Xem danh sach yeu cau lien he.
- Loc yeu cau theo trang thai.
- Xem chi tiet noi dung va tep dinh kem.
- Cap nhat trang thai xu ly.
- Ghi noi dung phan hoi.

#### Goi y anh chup

- Chup bang danh sach lien he.
- Chup modal chi tiet va form phan hoi.

## 4. Goi y bo anh chen vao bao cao

### 4.1 Anh giao dien public nen co

| STT | Anh nen chup | Muc dich chen vao bao cao |
| --- | --- | --- |
| 1 | Trang chu public | Gioi thieu giao dien nguoi dung |
| 2 | Trang danh sach san | Minh hoa chuc nang xem/loc san |
| 3 | Timeline lich san | Minh hoa tra cuu lich va trang thai san |
| 4 | Form dat san | Minh hoa quy trinh tao phieu dat |
| 5 | Tom tat gia/thanh toan | Minh hoa thanh toan va dat coc |
| 6 | Trang tin tuc | Minh hoa module tin tuc public |
| 7 | Chi tiet tin tuc | Minh hoa noi dung bai viet |
| 8 | Trang lien he | Minh hoa gui yeu cau ho tro |
| 9 | Lich su tai khoan | Minh hoa theo doi yeu cau cua requester |

### 4.2 Anh dashboard/admin nen co

| STT | Anh nen chup | Muc dich chen vao bao cao |
| --- | --- | --- |
| 1 | Dashboard tong quan | Minh hoa thong ke va tong quan van hanh |
| 2 | Quan ly san | Minh hoa CRUD san |
| 3 | Quan ly phieu dat | Minh hoa quan ly booking |
| 4 | Duyet lich | Minh hoa quy trinh phe duyet |
| 5 | Quan ly tin tuc | Minh hoa module news backend/admin |
| 6 | Quan ly tai khoan | Minh hoa phan quyen admin |
| 7 | Bao cao thong ke | Minh hoa phan tich du lieu |
| 8 | Ma giam gia | Minh hoa voucher |
| 9 | Quan ly lien he | Minh hoa xu ly ho tro |

## 5. Mau caption ngan de chen duoi hinh

- **Hinh X. Trang chu TVU Sportify**: hien thi tong quan he thong va cac loi ich cua viec dat san truc tuyen.
- **Hinh X. Danh sach san the thao**: nguoi dung co the loc san, xem gia, suc chua va chon san can dat.
- **Hinh X. Timeline lich san**: he thong hien thi trang thai san theo ngay, tuan, thang va cac khung gio da co lich.
- **Hinh X. Form dat san**: nguoi dung nhap thong tin lien he, thoi gian, muc dich, voucher va hinh thuc thanh toan.
- **Hinh X. Dashboard quan tri**: can bo quan ly theo doi so luong phieu dat, doanh thu, top san va khung gio cao diem.
- **Hinh X. Man hinh duyet lich**: can bo co the phe duyet, tu choi hoac ghep cac phieu san ghep.
- **Hinh X. Quan ly tin tuc**: admin/manager tao danh muc, bai viet va cap nhat trang thai hien thi public.
- **Hinh X. Quan ly lien he**: can bo tiep nhan, xem chi tiet va phan hoi yeu cau cua nguoi dung.
