# Kich ban thuyet trinh TVU Sportify

## 1. Dinh huong thuyet trinh

Thoi luong goi y: 8-10 phut.

Trong tam can nhan manh: **TVU Sportify la he thong so hoa quy trinh quan ly nha thi dau va dat san the thao, trong do nghiep vu cot loi la xem lich san, tao phieu dat san, kiem tra xung dot, duyet lich, theo doi thanh toan va thong ke van hanh.**

Khong nen trinh bay theo kieu liet ke tat ca trang. Nen dan giam khao di theo mot luong nghiep vu that:

1. Nguoi dung xem san va lich trong.
2. Nguoi dung gui yeu cau dat san.
3. He thong kiem tra trung lich, bao tri, voucher va thanh toan.
4. Can bo quan ly duyet/tu choi/ghep phieu.
5. He thong tong hop dashboard, doanh thu va bao cao.

## 2. Loi mo dau

Kinh thua quy thay co, em xin trinh bay de tai khoa luan: **Xay dung he thong quan ly nha thi dau va dat san the thao Dai hoc Tra Vinh**, ten san pham la **TVU Sportify**.

Xuat phat tu thuc te nha thi dau va cac san the thao cua truong duoc su dung thuong xuyen cho hoc tap, ren luyen the chat, cau lac bo, thi dau va su kien, viec quan ly thu cong bang so ghi chep, dien thoai, tin nhan hoac file Excel de phat sinh nhieu van de. Vi du: trung lich, kho biet san nao con trong, kho theo doi phieu dang cho duyet, lich bao tri co the trung voi lich dat san, va can bo quan ly kho tong hop doanh thu hay tan suat su dung san.

Tu van de do, em xay dung TVU Sportify nhu mot he thong web giup tap trung hoa du lieu va so hoa quy trinh van hanh san the thao. He thong phuc vu hai nhom chinh: nguoi dung dat san va can bo quan ly.

## 3. Muc tieu va pham vi

Muc tieu tong quat cua he thong la ho tro nha truong quan ly tap trung nha thi dau va cac san the thao. He thong cho phep nguoi dung xem thong tin san, xem timeline lich san, dat san truc tuyen, gui lien he va doc tin tuc. O phia quan tri, can bo co the quan ly san, duyet phieu dat, theo doi bao tri, quan ly doanh thu, voucher, tin tuc, lien he va tai khoan.

Trong pham vi do an, em tap trung vao cac chuc nang da xay dung trong source code:

- Quan ly san va trang thai san.
- Dat san, kiem tra lich trong va kiem tra xung dot.
- Duyet, tu choi, huy hoac ghep phieu dat san.
- Xac thuc JWT va phan quyen admin, manager, requester.
- Quan ly bao tri, doanh thu, voucher, lien he va tin tuc.
- Ho tro thanh toan chuyen khoan bang ma thanh toan va SePay webhook o muc demo.

Phan trong tam nhat cua he thong la **nghiep vu dat san va van hanh lich san**, vi day la noi giai quyet truc tiep van de trung lich, thieu minh bach va kho quan ly khi lam thu cong.

## 4. Doi tuong su dung

He thong co bon nhom doi tuong:

- **Nguoi dung cong khai**: co the xem san, xem tin tuc, gui lien he va tao phieu dat san.
- **Requester**: la nguoi dung da dang ky, co the dang nhap, dat san va xem lich su cua minh.
- **Manager**: la can bo quan ly, co the quan ly san, duyet lich, bao tri, doanh thu, voucher, tin tuc va lien he.
- **Admin**: co quyen cao nhat, ngoai cac chuc nang cua manager con co the quan ly tai khoan, vai tro va trang thai nguoi dung.

Cach chia vai tro nay giup he thong tach ro phan cong khai va phan noi bo, dong thoi dam bao moi nguoi chi thao tac dung pham vi quyen cua minh.

## 5. Nghiep vu cot loi: dat san va duyet lich

Day la phan em muon nhan manh nhat trong de tai.

Khi nguoi dung muon dat san, truoc tien ho co the vao trang danh sach san de xem cac san dang hoat dong, loc theo loai san, xem gia, suc chua va timeline lich san theo ngay, tuan hoac thang. Timeline giup nguoi dung biet khung gio nao da co lich va han che viec gui yeu cau trung.

Sau khi chon san, nguoi dung nhap thong tin dat san gom ho ten, so dien thoai, email, ngay gio, muc dich su dung, voucher neu co va hinh thuc thanh toan. Khi gui len backend, he thong khong chi luu phieu ngay, ma thuc hien cac lop kiem tra:

1. Kiem tra thoi gian ket thuc phai lon hon thoi gian bat dau.
2. Khong cho dat lich trong qua khu.
3. Kiem tra trung voi cac phieu dang `pending` hoac `approved`.
4. Kiem tra trung voi lich bao tri co trang thai `scheduled` hoac `in_progress`.
5. Kiem tra them quan he san cha/con hoac cac san co dung chung khong gian.
6. Neu co voucher thi kiem tra hieu luc va tinh lai so tien.

Neu hop le, he thong tao phieu voi trang thai ban dau la `pending`. Neu nguoi dung chon chuyen khoan, backend sinh ma thanh toan dang `TVUxxxxxxxx` de doi chieu giao dich.

Sau do, manager vao man hinh duyet lich de xem cac phieu dang cho duyet. Manager co the phe duyet, tu choi, huy phieu hoac ghep hai phieu san ghep neu phu hop. Truoc khi duyet, backend van kiem tra lai xung dot de dam bao lich da duyet khong bi trung. Khi mot phieu duoc duyet, he thong co co che xu ly cac phieu pending bi trung khung gio.

Diem quan trong o day la he thong khong chi lam form dat san, ma da mo hinh hoa quy trinh van hanh that: co lich trong, co trang thai xu ly, co bao tri, co thanh toan, co phan quyen va co thong ke sau do.

## 6. Kien truc he thong

Ve ky thuat, TVU Sportify duoc xay dung theo mo hinh **Client - Server - Database**.

- **Frontend** su dung React 18 va Vite, phu trach giao dien public va dashboard quan tri.
- **Backend** su dung NestJS, cung cap REST API voi prefix `/api`, xu ly nghiep vu, xac thuc, phan quyen va ket noi co so du lieu.
- **MongoDB** luu tru cac collection chinh nhu users, facilities, bookings, maintenance, revenue, vouchers, contact requests, news categories va news articles.
- **SePay** duoc tich hop o muc demo de nhan webhook hoac kiem tra giao dich chuyen khoan.

Backend duoc tach thanh cac module nhu AuthModule, UsersModule, FacilitiesModule, BookingsModule, MaintenanceModule, RevenueModule, VouchersModule, ContactsModule, NewsModule va SeedModule. Cach tach module nay giup source code ro rang, moi nhom nghiep vu co controller, service, DTO va schema rieng, nen de bao tri va mo rong.

Ve bao mat, he thong su dung JWT de xac thuc, bcrypt de bam mat khau, guard de bao ve API noi bo va RBAC de phan quyen theo vai tro admin, manager, requester.

## 7. Cac chuc nang ho tro van hanh

Ben canh dat san, he thong co cac module ho tro de quy trinh van hanh day du hon.

Module **quan ly san** cho phep them, sua, xoa san, cap nhat gia, suc chua, trang thai active/maintenance/inactive va cau hinh quan he san cha/con.

Module **bao tri** giup lap lich bao tri va khoa cac khung gio khong the dat. Dieu nay quan trong vi trong thuc te san dang sua chua thi khong duoc cho nguoi dung dat trung.

Module **doanh thu va dashboard** tong hop so luong phieu dat, doanh thu, top san duoc dat nhieu, khung gio cao diem va xu huong dat san. Day la phan giup can bo quan ly khong chi xu ly tung phieu, ma con co du lieu de danh gia hieu qua khai thac san.

Module **voucher** ho tro ma giam gia, thoi gian hieu luc, gioi han su dung va trang thai.

Module **tin tuc** giup nha truong dang thong bao, su kien, lich thi dau, bao tri hoac quy dinh su dung san.

Module **lien he** giup nguoi dung gui yeu cau ho tro va can bo co the phan hoi, cap nhat trang thai xu ly.

## 8. Kich ban demo goi y

Khi demo, em se di theo mot quy trinh thuc te thay vi mo tung trang rieng le.

Buoc 1, em vao trang public va gioi thieu nhanh he thong TVU Sportify. Sau do chuyen sang trang san de cho thay danh sach san, bo loc va timeline lich san.

Buoc 2, em chon mot san va thuc hien dat san. Tai day em nhap thong tin nguoi dat, ngay gio, muc dich, voucher neu co va chon hinh thuc thanh toan. Em nhan manh rang truoc khi tao phieu, backend se kiem tra trung lich va lich bao tri.

Buoc 3, sau khi tao phieu, em dang nhap bang tai khoan manager/admin va vao man hinh duyet lich. Tai day em cho thay phieu vua tao dang o trang thai cho duyet, sau do thuc hien phe duyet hoac tu choi.

Buoc 4, em mo dashboard de cho thay du lieu duoc cap nhat, gom so phieu, trang thai phieu, doanh thu va cac thong ke ve san.

Buoc 5, neu con thoi gian, em mo them trang quan ly san de minh hoa viec cap nhat trang thai bao tri, va trang tin tuc/lien he de cho thay cac module ho tro van hanh.

## 9. Ket qua dat duoc

Sau qua trinh thuc hien, he thong da hoan thanh duoc phan lon chuc nang cot loi cua mot he thong quan ly nha thi dau va dat san the thao trong moi truong dai hoc.

Ve phia nguoi dung, he thong co giao dien public de xem san, xem lich, dat san, doc tin tuc, gui lien he va theo doi lich su.

Ve phia quan tri, he thong co dashboard va cac man hinh quan ly san, phieu dat, duyet lich, tin tuc, tai khoan, bao cao, voucher va lien he.

Ve phia backend, he thong da tach module ro rang, co REST API, co MongoDB, co JWT/RBAC, co kiem tra xung dot lich va co ho tro thanh toan chuyen khoan o muc demo.

Ket qua quan trong nhat la he thong da giai quyet duoc cac van de cua cach quan ly thu cong: giam nguy co trung lich, minh bach trang thai xu ly, tap trung du lieu san va phieu dat, dong thoi tao nen tang de thong ke va mo rong trong tuong lai.

## 10. Han che va huong phat trien

Ben canh ket qua dat duoc, he thong van con mot so han che:

- Chua co ung dung mobile native.
- Chua tich hop cong thanh toan truc tuyen hoan chinh nhu VNPAY, MoMo hoac Stripe.
- Chua co audit log rieng de ghi lai moi thao tac quan tri.
- Chua co thong bao email, SMS hoac Zalo tu dong day du.
- Kiem thu tu dong chua day du, chu yeu kiem thu bang Postman va giao dien.
- Chua co chuc nang xuat bao cao Excel/PDF truc tiep tu giao dien.

Huong phat trien tiep theo la bo sung kiem thu tu dong, audit log, thong bao, xuat bao cao, thanh toan truc tuyen hoan chinh, mobile/PWA va cau hinh trien khai san xuat nhu Docker, CI/CD, monitoring va backup.

## 11. Ket luan

Tong ket lai, TVU Sportify la he thong web giup so hoa quy trinh quan ly nha thi dau va dat san the thao Dai hoc Tra Vinh. He thong duoc xay dung voi React, NestJS va MongoDB, co xac thuc, phan quyen, quan ly san, dat san, duyet lich, bao tri, doanh thu, voucher, tin tuc va lien he.

Trong do, dong gop chinh cua de tai nam o viec mo hinh hoa quy trinh dat san va van hanh lich san: nguoi dung co the xem lich va gui yeu cau, backend kiem tra xung dot va bao tri, can bo co the duyet lich, va du lieu duoc tong hop thanh dashboard de ho tro quan ly.

Voi nen tang hien co, he thong co the phat trien tiep thanh mot cong cu quan ly san the thao hoan chinh hon, phuc vu viec van hanh trong moi truong dai hoc mot cach minh bach, tap trung va hieu qua.

Em xin ket thuc phan trinh bay. Em xin cam on quy thay co da lang nghe.

## 12. Cau tra loi nhanh cho cau hoi co the gap

**Cau hoi: Vi sao chon MongoDB?**

MongoDB phu hop voi he thong co nhieu loai du lieu nghiep vu nhu san, booking, tin tuc, lien he, voucher. Mongoose giup dinh nghia schema ro rang nhung van linh hoat khi can mo rong truong du lieu.

**Cau hoi: Phan nao la trong tam cua de tai?**

Trong tam la nghiep vu dat san va quan ly lich san: xem lich trong, tao phieu, kiem tra xung dot voi booking va bao tri, duyet lich, thanh toan va thong ke.

**Cau hoi: He thong ngan trung lich nhu the nao?**

Backend kiem tra thoi gian dat voi cac booking co trang thai `pending` hoac `approved`, lich bao tri `scheduled` hoac `in_progress`, dong thoi xet them quan he san cha/con hoac cac san lien quan.

**Cau hoi: Admin va manager khac nhau the nao?**

Manager xu ly nghiep vu van hanh nhu san, phieu dat, duyet lich, bao tri, doanh thu, tin tuc, lien he. Admin co them quyen quan ly tai khoan, vai tro, khoa/mo va xoa tai khoan.

**Cau hoi: Thanh toan da hoan chinh chua?**

He thong hien ho tro thanh toan chuyen khoan o muc demo bang ma thanh toan `TVUxxxxxxxx` va webhook/check giao dich SePay. Chua tich hop cong thanh toan truc tuyen day du nhu VNPAY, MoMo hoac Stripe.

**Cau hoi: Neu dua vao thuc te can bo sung gi?**

Can bo sung kiem thu tu dong, audit log, thong bao email/SMS/Zalo, backup du lieu, xuat bao cao, thanh toan hoan chinh va cau hinh trien khai san xuat.
