import { useEffect, useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { apiClient } from "../api/client.js";
import PublicFooter from "../components/PublicFooter.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { PublicHeader } from "./PublicCourtsPage.jsx";

const currency = new Intl.NumberFormat("vi-VN");

const bookingStatusLabels = {
    pending: "Chờ duyệt",
    approved: "Đã duyệt",
    rejected: "Từ chối",
    cancelled: "Đã hủy",
};

const paymentStatusLabels = {
    unpaid: "Chưa thanh toán",
    pending: "Chờ chuyển khoản",
    paid: "Đã thanh toán",
    failed: "Thanh toán lỗi",
};

const paymentMethodLabels = {
    bank_transfer: "Chuyển khoản ngân hàng",
    direct: "Thanh toán trực tiếp tại sân",
};

const contactStatusLabels = {
    new: "Mới tiếp nhận",
    processing: "Đang xử lý",
    responded: "Đã phản hồi",
    completed: "Hoàn thành",
};

const statusDescriptions = {
    pending: "Phiếu đã được gửi và đang chờ Staff/Admin duyệt.",
    approved: "Phiếu đã được duyệt. Bạn có thể đến sân theo đúng khung giờ.",
    rejected: "Phiếu bị từ chối. Vui lòng chọn ngày hoặc khung giờ khác.",
    cancelled: "Phiếu đã bị hủy và không còn hiệu lực.",
};

function formatMoney(value) {
    return `${currency.format(value || 0)} VND`;
}

function formatDateTime(value) {
    if (!value) return "Đang cập nhật";
    return new Date(value).toLocaleString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
}

function formatDate(value) {
    if (!value) return "Đang cập nhật";
    return new Date(value).toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
}

function getFacility(booking) {
    return typeof booking.facilityId === "object" && booking.facilityId ? booking.facilityId : null;
}

function getNoteLines(notes) {
    if (!notes) {
        return ["Không có ghi chú"];
    }
    const normalized = notes.replace(
        /\s+(Tên sân:|Email:|Yêu cầu:|Khung giờ:|Thanh toán:|Mã giảm giá:|Ghi chú:)/g,
        "\n$1"
    );
    return normalized
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
}

export default function UserActivityPage() {
    const { user, isReady } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [openBookingId, setOpenBookingId] = useState("");
    const [openContactCode, setOpenContactCode] = useState("");
    const [openResponseCode, setOpenResponseCode] = useState("");

    useEffect(() => {
        if (!isReady || !user || user.role !== "requester") return;

        setLoading(true);
        setError("");
        Promise.all([apiClient.getMyBookings(), apiClient.getMyContactRequests()])
            .then(([bookingData, contactData]) => {
                setBookings(bookingData);
                setContacts(contactData);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [isReady, user]);

    const stats = useMemo(() => {
        const bookingPending = bookings.filter((booking) => booking.status === "pending").length;
        const contactOpen = contacts.filter((item) => ["new", "processing"].includes(item.status)).length;
        return {
            bookings: bookings.length,
            contacts: contacts.length,
            waiting: bookingPending + contactOpen,
            completed:
                bookings.filter((booking) => booking.status === "approved").length +
                contacts.filter((item) => ["responded", "completed"].includes(item.status)).length,
        };
    }, [bookings, contacts]);

    if (!isReady) {
        return <div className="centered muted">Đang tải phiên đăng nhập...</div>;
    }

    if (!user) {
        return <Navigate to="/login?type=user&redirect=%2Ftai-khoan%2Flich-su" replace />;
    }

    if (user.role !== "requester") {
        return <Navigate to="/app" replace />;
    }

    return (
        <div className="sportify-public court-page user-activity-page">
            <PublicHeader />
            <section className="court-hero compact">
                <div className="court-hero-inner">
                    <p>Trang chủ &gt; Tài khoản</p>
                    <h1>Hoạt động của tôi</h1>
                    <span>Theo dõi lịch sử đặt sân, yêu cầu liên hệ và trạng thái xử lý trên hệ thống.</span>
                </div>
            </section>

            <main className="court-page-main user-activity-main">
                <section className="activity-summary">
                    <article>
                        <span>Phiếu đặt sân</span>
                        <strong>{stats.bookings}</strong>
                    </article>
                    <article>
                        <span>Yêu cầu liên hệ</span>
                        <strong>{stats.contacts}</strong>
                    </article>
                    <article>
                        <span>Đang chờ xử lý</span>
                        <strong>{stats.waiting}</strong>
                    </article>
                    <article>
                        <span>Đã xử lý</span>
                        <strong>{stats.completed}</strong>
                    </article>
                </section>

                {error && <div className="error">{error}</div>}

                <div className="activity-columns">
                <section className="activity-panel activity-column-panel">
                    <div className="activity-head">
                        <div>
                            <h2>Lịch sử đặt sân</h2>
                            <p>Xin chào {user.username}, đây là toàn bộ phiếu đặt sân được tạo bằng tài khoản của bạn.</p>
                        </div>
                        <Link className="activity-create-button" to="/san">
                            <span className="activity-create-icon" aria-hidden="true">+</span>
                            <span>Đặt sân mới</span>
                        </Link>
                    </div>

                    {loading ? (
                        <div className="activity-empty">Đang tải lịch sử đặt sân...</div>
                    ) : bookings.length === 0 ? (
                        <div className="activity-empty">
                            <h3>Chưa có phiếu đặt sân</h3>
                            <p>Bạn có thể chọn sân, ngày và khung giờ để gửi yêu cầu đặt sân đầu tiên.</p>
                            <Link className="activity-create-button" to="/san">
                                <span className="activity-create-icon" aria-hidden="true">+</span>
                                <span>Xem danh sách sân</span>
                            </Link>
                        </div>
                    ) : (
                        <div className="activity-list">
                            {bookings.map((booking) => {
                                const facility = getFacility(booking);
                                return (
                                    <article
                                        className={`activity-card ${openBookingId === booking._id ? "is-open" : ""}`}
                                        key={booking._id}
                                    >
                                        <div>
                                            <span className={`status ${booking.status}`}>
                                                {bookingStatusLabels[booking.status] || booking.status}
                                            </span>
                                            <h3>{booking.courtName || facility?.name || "Sân đang cập nhật"}</h3>
                                            <p>{statusDescriptions[booking.status] || "Trạng thái đang được cập nhật."}</p>
                                            <button
                                                className="activity-drop-button"
                                                type="button"
                                                onClick={() =>
                                                    setOpenBookingId((current) => (current === booking._id ? "" : booking._id))
                                                }
                                            >
                                                <span>{openBookingId === booking._id ? "Thu gọn" : "Xem chi tiết"}</span>
                                                <span className="activity-drop-icon" aria-hidden="true" />
                                            </button>
                                        </div>
                                        {openBookingId === booking._id && (
                                        <dl>
                                            <div>
                                                <dt>Thời gian nhận sân</dt>
                                                <dd>{formatDateTime(booking.startTime)}</dd>
                                            </div>
                                            <div>
                                                <dt>Thời gian trả sân</dt>
                                                <dd>{formatDateTime(booking.endTime)}</dd>
                                            </div>
                                            <div>
                                                <dt>Mục đích</dt>
                                                <dd>{booking.purpose}</dd>
                                            </div>
                                            <div>
                                                <dt>Yêu cầu</dt>
                                                <dd>{booking.requestType || "Đang cập nhật"}</dd>
                                            </div>
                                            <div>
                                                <dt>Loại sân</dt>
                                                <dd>{facility?.type || "Đang cập nhật"}</dd>
                                            </div>
                                            <div>
                                                <dt>Khu vực</dt>
                                                <dd>{facility?.zone || "Đang cập nhật"}</dd>
                                            </div>
                                            <div>
                                                <dt>Giá mỗi giờ</dt>
                                                <dd>{formatMoney(facility?.pricePerHour)}</dd>
                                            </div>
                                            <div>
                                                <dt>Phương thức thanh toán</dt>
                                                <dd>{paymentMethodLabels[booking.paymentMethod] || "Đang cập nhật"}</dd>
                                            </div>
                                            <div>
                                                <dt>Trạng thái thanh toán</dt>
                                                <dd>{paymentStatusLabels[booking.paymentStatus || "unpaid"]}</dd>
                                            </div>
                                            <div>
                                                <dt>Mã chuyển khoản</dt>
                                                <dd>{booking.paymentCode || "Không có"}</dd>
                                            </div>
                                            <div>
                                                <dt>Số tiền cần thanh toán</dt>
                                                <dd>{formatMoney(booking.paymentAmount)}</dd>
                                            </div>
                                            <div className="activity-note">
                                                <dt>Ghi chú</dt>
                                                <dd>
                                                    <ul className="activity-note-list">
                                                        {getNoteLines(booking.notes).map((line) => (
                                                            <li key={line}>{line}</li>
                                                        ))}
                                                    </ul>
                                                </dd>
                                            </div>
                                        </dl>
                                        )}
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>

                <section className="activity-panel activity-column-panel">
                    <div className="activity-head">
                        <div>
                            <h2>Lịch sử liên hệ</h2>
                            <p>Các yêu cầu hỗ trợ, phản ánh sự cố và góp ý bạn đã gửi cho Ban quản lý.</p>
                        </div>
                        <Link className="activity-create-button" to="/lien-he">
                            <span className="activity-create-icon" aria-hidden="true">+</span>
                            <span>Gửi liên hệ mới</span>
                        </Link>
                    </div>

                    {loading ? (
                        <div className="activity-empty">Đang tải lịch sử liên hệ...</div>
                    ) : contacts.length === 0 ? (
                        <div className="activity-empty">
                            <h3>Chưa có yêu cầu liên hệ</h3>
                            <p>Khi cần hỗ trợ, bạn có thể gửi yêu cầu ở trang Liên hệ và theo dõi trạng thái tại đây.</p>
                            <Link className="activity-create-button" to="/lien-he">
                                <span className="activity-create-icon" aria-hidden="true">+</span>
                                <span>Gửi yêu cầu liên hệ</span>
                            </Link>
                        </div>
                    ) : (
                        <div className="activity-list">
                            {contacts.map((item) => (
                                <article
                                    className={`activity-card contact-history-card ${
                                        openContactCode === item.requestCode ? "is-open" : ""
                                    }`}
                                    key={item._id || item.requestCode}
                                >
                                    <div>
                                        <span className={`status ${item.status}`}>
                                            {contactStatusLabels[item.status] || item.status}
                                        </span>
                                        <h3>{item.subject}</h3>
                                        <p>{item.response || "Ban quản lý đang tiếp nhận và xử lý yêu cầu của bạn."}</p>
                                        <button
                                            className="activity-drop-button"
                                            type="button"
                                            onClick={() =>
                                                setOpenContactCode((current) =>
                                                    current === item.requestCode ? "" : item.requestCode
                                                )
                                            }
                                        >
                                            <span>{openContactCode === item.requestCode ? "Thu gọn" : "Xem chi tiết"}</span>
                                            <span className="activity-drop-icon" aria-hidden="true" />
                                        </button>
                                    </div>
                                    {openContactCode === item.requestCode && (
                                    <dl>
                                        <div>
                                            <dt>Mã yêu cầu</dt>
                                            <dd>{item.requestCode}</dd>
                                        </div>
                                        <div>
                                            <dt>Ngày gửi</dt>
                                            <dd>{formatDate(item.createdAt)}</dd>
                                        </div>
                                        <div>
                                            <dt>Loại yêu cầu</dt>
                                            <dd>{item.requestType}</dd>
                                        </div>
                                        <div>
                                            <dt>Cập nhật gần nhất</dt>
                                            <dd>{formatDateTime(item.updatedAt || item.createdAt)}</dd>
                                        </div>
                                        <div className="activity-note">
                                            <dt>Nội dung</dt>
                                            <dd>{item.detail}</dd>
                                        </div>
                                        <div className="activity-note">
                                            <dt>Phản hồi</dt>
                                            <dd>
                                                <button
                                                    className="activity-response-button"
                                                    type="button"
                                                    onClick={() =>
                                                        setOpenResponseCode((current) =>
                                                            current === item.requestCode ? "" : item.requestCode
                                                        )
                                                    }
                                                >
                                                    {openResponseCode === item.requestCode
                                                        ? "Ẩn phản hồi"
                                                        : "Xem phản hồi từ Admin sân"}
                                                </button>
                                            </dd>
                                        </div>
                                        {openResponseCode === item.requestCode && (
                                            <div className="activity-note activity-admin-response">
                                                <dt>Phản hồi từ Admin sân</dt>
                                                <dd>
                                                    {item.response ||
                                                        "Admin/Staff chưa phản hồi yêu cầu này. Bạn vui lòng theo dõi trạng thái xử lý tại đây."}
                                                </dd>
                                            </div>
                                        )}
                                    </dl>
                                    )}
                                </article>
                            ))}
                        </div>
                    )}
                </section>
                </div>
            </main>
            <PublicFooter />
        </div>
    );
}
