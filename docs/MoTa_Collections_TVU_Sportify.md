# Mo ta collection va bang du lieu TVU Sportify

Tai lieu nay mo ta cac collection MongoDB cua he thong TVU Sportify va cac bang phu duoc mo phong trong file `HeThong_TVU_Sportify.dbml` de ve ERD tren dbdiagram.io.

## 1. Tong quan collection

| Collection/Bang | Loai | Y nghia |
| --- | --- | --- |
| `users` | Collection thuc | Luu tai khoan, mat khau da bam, vai tro va trang thai nguoi dung |
| `facilities` | Collection thuc | Luu danh muc san/khu vuc the thao |
| `facility_children` | Bang mo phong | Mo ta mang `childFacilityIds` trong `facilities` |
| `bookings` | Collection thuc | Luu phieu dat san, trang thai duyet va thong tin thanh toan |
| `booking_payments` | Bang mo phong | Gom cac truong thanh toan nam trong `bookings` de ERD de doc hon |
| `maintenance` | Collection thuc | Luu lich bao tri san |
| `revenue` | Collection thuc | Luu ban ghi doanh thu |
| `vouchers` | Collection thuc | Luu ma giam gia |
| `contact_requests` | Collection thuc | Luu yeu cau lien he/ho tro |
| `contact_attachments` | Bang mo phong | Mo ta mang attachment nhung trong `contact_requests` |
| `news_categories` | Collection thuc | Luu danh muc tin tuc |
| `news_articles` | Collection thuc | Luu bai viet tin tuc |

## 2. Mo ta chi tiet

### 2.1 `users`

Collection `users` quan ly tai khoan dang nhap cua he thong.

| Truong | Mo ta |
| --- | --- |
| `_id` | ObjectId cua user |
| `username` | Ten dang nhap duy nhat |
| `passwordHash` | Mat khau da bam bang bcrypt |
| `role` | Vai tro: `admin`, `manager`, `requester` |
| `isActive` | Tai khoan dang hoat dong hay bi khoa |
| `createdAt`, `updatedAt` | Thoi gian tao va cap nhat |

Quan he:

- Mot `user` co the tao nhieu `bookings` thong qua `bookings.createdBy`.

### 2.2 `facilities`

Collection `facilities` quan ly san the thao, nha thi dau hoac khu vuc su dung.

| Truong | Mo ta |
| --- | --- |
| `_id` | ObjectId cua san |
| `name` | Ten san |
| `zone` | Khu vuc |
| `address` | Dia chi/vi tri chi tiet |
| `type` | Loai san |
| `capacity` | Suc chua |
| `pricePerHour` | Gia theo gio |
| `imageUrl` | Anh san hoac ma anh dai dien |
| `status` | `active`, `maintenance`, `inactive` |
| `courtType` | Loai san chi tiet |
| `parentFacilityId` | San cha neu day la san con |
| `childFacilityIds` | Mang ObjectId san con trong MongoDB |

Quan he:

- Mot `facility` co nhieu `bookings`.
- Mot `facility` co nhieu `maintenance`.
- Mot `facility` co the co `parentFacilityId` tro den mot `facility` khac.
- Mang `childFacilityIds` duoc mo phong bang `facility_children`.

### 2.3 `facility_children`

Bang nay khong phai collection MongoDB rieng. No duoc them vao DBML de mo ta quan he cha/con cua `facilities.childFacilityIds`.

| Truong | Mo ta |
| --- | --- |
| `parentFacilityId` | San cha |
| `childFacilityId` | San con |

### 2.4 `bookings`

Collection `bookings` luu phieu dat san va trang thai xu ly.

| Truong | Mo ta |
| --- | --- |
| `_id` | ObjectId cua phieu dat |
| `facilityId` | San duoc dat |
| `requesterName` | Ho ten nguoi dat |
| `purpose` | Muc dich su dung |
| `courtName` | Ten san hien thi |
| `requestType` | Loai yeu cau, vi du san nguyen/san ghep |
| `phone`, `email` | Thong tin lien he |
| `paymentMethod` | Phuong thuc thanh toan |
| `paymentStatus` | `unpaid`, `pending`, `paid`, `failed` |
| `paymentCode` | Ma chuyen khoan |
| `paymentAmount` | So tien can thanh toan/dat coc |
| `paidAmount` | So tien da thanh toan |
| `paidAt` | Thoi diem thanh toan |
| `paymentTransactionId` | Ma giao dich |
| `paymentNote` | Ghi chu thanh toan |
| `promoCode` | Ma voucher da ap dung |
| `startTime`, `endTime` | Khoang thoi gian dat san |
| `status` | `pending`, `approved`, `rejected`, `cancelled` |
| `notes` | Ghi chu |
| `createdBy` | User tao phieu neu co dang nhap |

Quan he:

- `bookings.facilityId` tham chieu `facilities._id`.
- `bookings.createdBy` tham chieu `users._id`.
- `bookings.promoCode` lien ket logic voi `vouchers.code`.

### 2.5 `booking_payments`

Bang mo phong, khong phai collection MongoDB rieng. Bang nay gom cac truong thanh toan nam trong `bookings`.

| Truong | Mo ta |
| --- | --- |
| `bookingId` | Phieu dat lien quan |
| `paymentMethod` | Phuong thuc thanh toan |
| `paymentStatus` | Trang thai thanh toan |
| `paymentCode` | Ma chuyen khoan |
| `paymentAmount` | So tien can thanh toan |
| `paidAmount` | So tien da thanh toan |
| `paidAt` | Thoi diem thanh toan |
| `paymentTransactionId` | Ma giao dich |
| `paymentNote` | Ghi chu thanh toan |

### 2.6 `maintenance`

Collection `maintenance` quan ly lich bao tri san.

| Truong | Mo ta |
| --- | --- |
| `_id` | ObjectId lich bao tri |
| `facilityId` | San bao tri |
| `title` | Tieu de bao tri |
| `startTime`, `endTime` | Khoang thoi gian bao tri |
| `status` | `scheduled`, `in_progress`, `done` |
| `notes` | Ghi chu |

Quan he:

- `maintenance.facilityId` tham chieu `facilities._id`.

### 2.7 `revenue`

Collection `revenue` luu cac khoan doanh thu/thu nhap.

| Truong | Mo ta |
| --- | --- |
| `_id` | ObjectId ban ghi doanh thu |
| `category` | Danh muc doanh thu |
| `amount` | So tien |
| `occurredAt` | Ngay phat sinh |
| `note` | Ghi chu |

### 2.8 `vouchers`

Collection `vouchers` quan ly ma giam gia.

| Truong | Mo ta |
| --- | --- |
| `_id` | ObjectId voucher |
| `code` | Ma giam gia duy nhat |
| `discountPercent` | Phan tram giam gia |
| `startDate`, `endDate` | Thoi gian hieu luc |
| `status` | `active`, `inactive`, `expired` |
| `usageLimit` | Gioi han su dung |
| `usedCount` | So lan da su dung |
| `note` | Ghi chu |

Quan he:

- `bookings.promoCode` lien ket logic voi `vouchers.code`.

### 2.9 `contact_requests`

Collection `contact_requests` luu yeu cau lien he/ho tro cua nguoi dung.

| Truong | Mo ta |
| --- | --- |
| `_id` | ObjectId yeu cau |
| `requestCode` | Ma yeu cau duy nhat |
| `fullName` | Ho ten nguoi gui |
| `createdBy`, `createdByUsername` | Thong tin tai khoan neu co |
| `identityCode` | Ma dinh danh/MSSV/CCCD neu co |
| `email`, `phone` | Thong tin lien he |
| `unit` | Don vi |
| `subject` | Chu de |
| `requestType` | Loai yeu cau |
| `detail` | Noi dung chi tiet |
| `attachments` | Mang tep dinh kem nhung trong document |
| `acceptedTerms` | Dong y dieu khoan |
| `status` | `new`, `processing`, `responded`, `completed` |
| `response` | Noi dung phan hoi |
| `handledBy` | Can bo xu ly |
| `confirmationEmailSent` | Trang thai gui email xac nhan |

### 2.10 `contact_attachments`

Bang mo phong cho mang `contact_requests.attachments`.

| Truong | Mo ta |
| --- | --- |
| `contactRequestId` | Yeu cau lien he so huu tep |
| `name` | Ten tep |
| `type` | Loai tep/MIME |
| `size` | Dung luong |
| `dataUrl` | Noi dung tep dang data URL |

### 2.11 `news_categories`

Collection `news_categories` quan ly danh muc tin tuc.

| Truong | Mo ta |
| --- | --- |
| `_id` | ObjectId danh muc |
| `name` | Ten danh muc |
| `slug` | Slug duy nhat |
| `description` | Mo ta |
| `status` | `active`, `hidden` |
| `sortOrder` | Thu tu hien thi |

Quan he:

- `news_articles.category` lien ket logic voi `news_categories.name`.

### 2.12 `news_articles`

Collection `news_articles` quan ly bai viet tin tuc.

| Truong | Mo ta |
| --- | --- |
| `_id` | ObjectId bai viet |
| `title` | Tieu de |
| `slug` | Slug bai viet |
| `category` | Ten danh muc |
| `summary` | Tom tat |
| `content` | Noi dung |
| `imageUrl` | Anh dai dien |
| `imageType` | Loai anh mac dinh |
| `status` | `draft`, `published`, `hidden` |
| `featured` | Tin noi bat |
| `important` | Tin quan trong |
| `publishedAt` | Ngay xuat ban |

Quan he:

- Lien ket logic `news_articles.category` voi `news_categories.name`.

## 3. Ghi chu khi ve ERD

- MongoDB khong bat buoc schema quan he nhu SQL, nhung Mongoose schema cua du an co cac tham chieu ObjectId ro rang.
- `facility_children`, `contact_attachments`, `booking_payments` la bang mo phong de ERD de hieu hon, khong phai collection rieng trong database hien tai.
- Cac quan he tu `promoCode` va `category` la quan he logic theo gia tri chuoi, khong phai ObjectId.
