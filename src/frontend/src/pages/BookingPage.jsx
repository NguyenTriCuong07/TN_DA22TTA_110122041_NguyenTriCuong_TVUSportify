import { useEffect, useMemo, useState } from "react";
import { apiClient } from "../api/client.js";
import { getBookingApprovalState } from "../utils/bookingApproval.js";

function getTodayInputValue() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

const initialFilters = {
    facilityId: "",
    date: getTodayInputValue(),
    fromTime: "",
    toTime: "",
    status: "",
};

const statusLabels = {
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

const currency = new Intl.NumberFormat("vi-VN");

function toQueryFilters(filters) {
    const next = {
        status: filters.status,
        facilityId: filters.facilityId,
    };
    if (filters.date && filters.fromTime) {
        next.from = new Date(`${filters.date}T${filters.fromTime}:00`).toISOString();
    } else if (filters.date) {
        next.from = new Date(`${filters.date}T00:00:00`).toISOString();
    }
    if (filters.date && filters.toTime) {
        next.to = new Date(`${filters.date}T${filters.toTime}:00`).toISOString();
    } else if (filters.date) {
        next.to = new Date(`${filters.date}T23:59:59`).toISOString();
    }
    return next;
}

function formatDateRange(startTime, endTime) {
    return `${new Date(startTime).toLocaleString("vi-VN")} - ${new Date(endTime).toLocaleString("vi-VN")}`;
}

function formatDateTime(value) {
    return value ? new Date(value).toLocaleString("vi-VN") : "Đang cập nhật";
}

function formatMoney(value) {
    return `${currency.format(value || 0)} VND`;
}

function getDurationHours(startTime, endTime) {
    return Math.max(0, (new Date(endTime) - new Date(startTime)) / 36e5);
}

function getNoteValue(notes, label) {
    if (!notes) {
        return "";
    }
    const line = notes
        .split(/\r?\n/)
        .map((item) => item.trim())
        .find((item) => item.toLowerCase().startsWith(`${label.toLowerCase()}:`));
    return line ? line.slice(label.length + 1).trim() : "";
}

function getFacilityName(booking, facilityMap) {
    return booking.courtName || getNoteValue(booking.notes, "Tên sân") || facilityMap[booking.facilityId]?.name || booking.facilityId;
}

export default function BookingPage() {
    const [facilities, setFacilities] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [filters, setFilters] = useState(initialFilters);
    const [message, setMessage] = useState("");
    const [selectedBooking, setSelectedBooking] = useState(null);

    const facilityMap = useMemo(() => {
        return facilities.reduce((acc, facility) => {
            acc[facility._id] = facility;
            return acc;
        }, {});
    }, [facilities]);

    const statusCount = useMemo(() => {
        return bookings.reduce((acc, booking) => {
            acc[booking.status] = (acc[booking.status] || 0) + 1;
            return acc;
        }, {});
    }, [bookings]);

    const loadData = () => {
        Promise.all([apiClient.getFacilities(), apiClient.getBookings(toQueryFilters(filters))]).then(
            ([facilityData, bookingData]) => {
                setFacilities(facilityData);
                setBookings(bookingData);
            }
        );
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleFilterChange = (event) => {
        setFilters((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    };

    const applyFilters = (event) => {
        event.preventDefault();
        loadData();
    };

    const resetFilters = () => {
        const nextFilters = {
            ...initialFilters,
            date: getTodayInputValue(),
        };
        setFilters(nextFilters);
        Promise.all([apiClient.getFacilities(), apiClient.getBookings(toQueryFilters(nextFilters))]).then(
            ([facilityData, bookingData]) => {
                setFacilities(facilityData);
                setBookings(bookingData);
            }
        );
    };

    const updateStatus = async (id, status) => {
        setMessage("");
        try {
            await apiClient.updateBookingStatus(id, { status });
            setMessage("Đã cập nhật trạng thái phiếu đặt.");
            setSelectedBooking(null);
            loadData();
        } catch (err) {
            setMessage(err.message);
        }
    };

    const cancelBooking = async (id) => {
        const confirmed = window.confirm("Hủy phiếu đặt này?");
        if (!confirmed) return;
        setMessage("");
        try {
            await apiClient.updateBookingStatus(id, { status: "cancelled" });
            setMessage("Đã hủy phiếu đặt.");
            setSelectedBooking(null);
            loadData();
        } catch (err) {
            setMessage(err.message);
        }
    };

    const updatePayment = async (id, payload) => {
        setMessage("");
        const updatedBooking = await apiClient.updateBookingPayment(id, payload);
        setMessage("Đã cập nhật trạng thái thanh toán.");
        setSelectedBooking(updatedBooking);
        loadData();
        return updatedBooking;
    };

    return (
        <section className="grid-stack">
            <div className="card">
                <div className="management-head booking-management-head">
                    <div>
                        <h3>Quản lý phiếu đặt</h3>
                        <p>
                            Chờ duyệt: {statusCount.pending || 0} · Đã duyệt: {statusCount.approved || 0} · Từ chối:{" "}
                            {statusCount.rejected || 0} · Đã hủy: {statusCount.cancelled || 0}
                        </p>
                    </div>
                </div>

                <form className="management-filters booking-filters" onSubmit={applyFilters}>
                    <label>
                        Sân
                        <select name="facilityId" value={filters.facilityId} onChange={handleFilterChange}>
                            <option value="">Tất cả sân</option>
                            {facilities.map((facility) => (
                                <option key={facility._id} value={facility._id}>
                                    {facility.name}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Ngày
                        <input type="date" name="date" value={filters.date} onChange={handleFilterChange} />
                    </label>
                    <label>
                        Từ giờ
                        <input type="time" name="fromTime" step="3600" value={filters.fromTime} onChange={handleFilterChange} />
                    </label>
                    <label>
                        Đến giờ
                        <input type="time" name="toTime" step="3600" value={filters.toTime} onChange={handleFilterChange} />
                    </label>
                    <label>
                        Trạng thái
                        <select name="status" value={filters.status} onChange={handleFilterChange}>
                            <option value="">Tất cả trạng thái</option>
                            <option value="pending">Chờ duyệt</option>
                            <option value="approved">Đã duyệt</option>
                            <option value="rejected">Từ chối</option>
                            <option value="cancelled">Đã hủy</option>
                        </select>
                    </label>
                    <button className="ghost" type="submit">
                        Lọc
                    </button>
                    <button className="ghost" type="button" onClick={resetFilters}>
                        Xóa lọc
                    </button>
                </form>

                {message && <div className="notice">{message}</div>}
                <div className="table booking-management-table">
                    <div className="table-row table-head">
                        <span>Sân</span>
                        <span>Thời gian</span>
                        <span>Mục đích</span>
                        <span>Trạng thái</span>
                        <span>Thao tác</span>
                    </div>
                    {bookings.map((item) => {
                        const approvalState = getBookingApprovalState(item.startTime, item.endTime);
                        return (
                        <div className="table-row" key={item._id}>
                            <span>{getFacilityName(item, facilityMap)}</span>
                            <span>{formatDateRange(item.startTime, item.endTime)}</span>
                            <span>{item.purpose}</span>
                            <span>
                                <span className={`status ${item.status}`}>{statusLabels[item.status] || item.status}</span>
                                <small className={`payment-mini-status ${item.paymentStatus || "unpaid"}`}>
                                    {paymentStatusLabels[item.paymentStatus || "unpaid"]}
                                </small>
                            </span>
                            <span className="action-group">
                                <button className="ghost" type="button" onClick={() => setSelectedBooking(item)}>
                                    Xem chi tiết
                                </button>
                                {item.status === "pending" && (
                                    <>
                                        <button
                                            className="ghost"
                                            type="button"
                                            disabled={!approvalState.allowed}
                                            title={approvalState.reason}
                                            onClick={() => updateStatus(item._id, "approved")}
                                        >
                                            {approvalState.actionLabel}
                                        </button>
                                        <button className="ghost danger" type="button" onClick={() => updateStatus(item._id, "rejected")}>
                                            Từ chối
                                        </button>
                                    </>
                                )}
                                {item.status !== "cancelled" && (
                                    <button className="ghost danger" type="button" onClick={() => cancelBooking(item._id)}>
                                        Hủy
                                    </button>
                                )}
                            </span>
                        </div>
                        );
                    })}
                    {bookings.length === 0 && (
                        <div className="table-row empty-row">
                            <span>Không có phiếu đặt phù hợp với bộ lọc hiện tại.</span>
                        </div>
                    )}
                </div>
            </div>

            {selectedBooking && (
                <BookingDetailModal
                    booking={selectedBooking}
                    facility={facilityMap[selectedBooking.facilityId]}
                    onClose={() => setSelectedBooking(null)}
                    onApprove={() => updateStatus(selectedBooking._id, "approved")}
                    onReject={() => updateStatus(selectedBooking._id, "rejected")}
                    onCancel={() => cancelBooking(selectedBooking._id)}
                    onUpdatePayment={(payload) => updatePayment(selectedBooking._id, payload)}
                />
            )}
        </section>
    );
}

function BookingDetailModal({ booking, facility, onClose, onApprove, onReject, onCancel, onUpdatePayment }) {
    const approvalState = getBookingApprovalState(booking.startTime, booking.endTime);
    const [paymentForm, setPaymentForm] = useState({
        paymentStatus: booking.paymentStatus || "unpaid",
        paidAmount: booking.paidAmount || 0,
        paymentTransactionId: booking.paymentTransactionId || "",
        paymentNote: booking.paymentNote || "",
    });
    const [paymentSaving, setPaymentSaving] = useState(false);
    const [paymentMessage, setPaymentMessage] = useState("");
    const facilityName = booking.courtName || getNoteValue(booking.notes, "Tên sân") || facility?.name || booking.facilityId;
    const requestType = booking.requestType || getNoteValue(booking.notes, "Yêu cầu") || "Chưa cập nhật";
    const phone = booking.phone || getNoteValue(booking.notes, "Số điện thoại") || "Chưa cập nhật";
    const email = booking.email || getNoteValue(booking.notes, "Email") || "Chưa cập nhật";
    const paymentMethod = booking.paymentMethod || getNoteValue(booking.notes, "Thanh toán") || "Chưa cập nhật";
    const paymentStatus = paymentStatusLabels[booking.paymentStatus || "unpaid"] || booking.paymentStatus;
    const promoCode = booking.promoCode || getNoteValue(booking.notes, "Mã giảm giá") || "Không có";
    const note = getNoteValue(booking.notes, "Ghi chú") || booking.notes || "Không có";
    const price = facility?.pricePerHour || 0;
    const duration = getDurationHours(booking.startTime, booking.endTime);
    const total = Math.round(price * duration);

    const updatePaymentField = (field, value) => {
        setPaymentForm((prev) => {
            if (field === "paymentStatus" && value === "paid" && Number(prev.paidAmount) <= 0) {
                return {
                    ...prev,
                    paymentStatus: value,
                    paidAmount: booking.paymentAmount || 0,
                };
            }
            return { ...prev, [field]: value };
        });
    };

    const handlePaymentSubmit = async (event) => {
        event.preventDefault();
        setPaymentSaving(true);
        setPaymentMessage("");
        try {
            const updatedBooking = await onUpdatePayment({
                ...paymentForm,
                paidAmount: Number(paymentForm.paidAmount || 0),
            });
            setPaymentForm({
                paymentStatus: updatedBooking.paymentStatus || "unpaid",
                paidAmount: updatedBooking.paidAmount || 0,
                paymentTransactionId: updatedBooking.paymentTransactionId || "",
                paymentNote: updatedBooking.paymentNote || "",
            });
            setPaymentMessage("Đã lưu thông tin thanh toán.");
        } catch (error) {
            setPaymentMessage(error.message);
        } finally {
            setPaymentSaving(false);
        }
    };

    return (
        <div className="modal-backdrop" role="presentation" onClick={onClose}>
            <article className="facility-detail-modal booking-detail-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
                <div className="modal-head">
                    <div>
                        <h2>Chi tiết phiếu đặt</h2>
                        <p>{facilityName}</p>
                    </div>
                    <button className="modal-close" type="button" onClick={onClose} aria-label="Đóng">
                        ×
                    </button>
                </div>

                <div className="booking-detail-body">
                    <section className="booking-detail-section">
                        <h3>Thông tin khách hàng</h3>
                        <dl className="booking-detail-list">
                            <dt>Người yêu cầu</dt>
                            <dd>{booking.requesterName || "Chưa cập nhật"}</dd>
                            <dt>Số điện thoại</dt>
                            <dd>{phone}</dd>
                            <dt>Email</dt>
                            <dd>{email}</dd>
                        </dl>
                    </section>

                    <section className="booking-detail-section">
                        <h3>Thông tin sân</h3>
                        <dl className="booking-detail-list">
                            <dt>Tên sân</dt>
                            <dd>{facilityName}</dd>
                            <dt>Loại sân</dt>
                            <dd>{facility?.type || "Chưa cập nhật"}</dd>
                            <dt>Khu vực</dt>
                            <dd>{facility?.zone || "Chưa cập nhật"}</dd>
                            <dt>Giá mỗi giờ</dt>
                            <dd>{formatMoney(price)}</dd>
                        </dl>
                    </section>

                    <section className="booking-detail-section">
                        <h3>Lịch đặt</h3>
                        <dl className="booking-detail-list">
                            <dt>Thời gian nhận sân</dt>
                            <dd>{formatDateTime(booking.startTime)}</dd>
                            <dt>Thời gian trả sân</dt>
                            <dd>{formatDateTime(booking.endTime)}</dd>
                            <dt>Thời lượng</dt>
                            <dd>{duration ? `${duration} giờ` : "Chưa cập nhật"}</dd>
                            <dt>Trạng thái</dt>
                            <dd>{statusLabels[booking.status] || booking.status}</dd>
                        </dl>
                    </section>

                    <section className="booking-detail-section">
                        <h3>Nội dung phiếu</h3>
                        <dl className="booking-detail-list">
                            <dt>Mục đích</dt>
                            <dd>{booking.purpose || "Chưa cập nhật"}</dd>
                            <dt>Yêu cầu</dt>
                            <dd>{requestType}</dd>
                            <dt>Thanh toán</dt>
                            <dd>{paymentMethod}</dd>
                            <dt>Trạng thái thanh toán</dt>
                            <dd>{paymentStatus}</dd>
                            <dt>Mã chuyển khoản</dt>
                            <dd>{booking.paymentCode || "Không có"}</dd>
                            <dt>Số tiền cần thanh toán</dt>
                            <dd>{formatMoney(booking.paymentAmount)}</dd>
                            <dt>Đã nhận</dt>
                            <dd>{formatMoney(booking.paidAmount)}</dd>
                            <dt>Mã giảm giá</dt>
                            <dd>{promoCode}</dd>
                            <dt>Tạm tính</dt>
                            <dd>{formatMoney(total)}</dd>
                        </dl>
                    </section>

                    <section className="booking-detail-section booking-detail-note">
                        <h3>Ghi chú</h3>
                        <p>{note}</p>
                    </section>

                    <form className="booking-detail-section booking-payment-editor" onSubmit={handlePaymentSubmit}>
                        <div className="booking-payment-editor-head">
                            <div>
                                <span>Quản trị thanh toán</span>
                                <h3>Cập nhật trạng thái thanh toán</h3>
                            </div>
                            <strong className={`payment-admin-status ${paymentForm.paymentStatus}`}>
                                {paymentStatusLabels[paymentForm.paymentStatus] || paymentForm.paymentStatus}
                            </strong>
                        </div>
                        <div className="booking-payment-editor-grid">
                            <label>
                                Trạng thái
                                <select
                                    value={paymentForm.paymentStatus}
                                    onChange={(event) => updatePaymentField("paymentStatus", event.target.value)}
                                >
                                    <option value="unpaid">Chưa thanh toán</option>
                                    <option value="pending">Chờ chuyển khoản</option>
                                    <option value="paid">Đã thanh toán</option>
                                    <option value="failed">Thanh toán lỗi</option>
                                </select>
                            </label>
                            <label>
                                Số tiền đã nhận
                                <input
                                    type="number"
                                    min="0"
                                    step="1000"
                                    value={paymentForm.paidAmount}
                                    onChange={(event) => updatePaymentField("paidAmount", event.target.value)}
                                />
                            </label>
                            <label>
                                Mã giao dịch
                                <input
                                    value={paymentForm.paymentTransactionId}
                                    onChange={(event) => updatePaymentField("paymentTransactionId", event.target.value)}
                                    placeholder="Nhập mã giao dịch nếu có"
                                />
                            </label>
                            <label>
                                Ghi chú thanh toán
                                <input
                                    value={paymentForm.paymentNote}
                                    onChange={(event) => updatePaymentField("paymentNote", event.target.value)}
                                    placeholder="Ví dụ: Đã thu tiền mặt tại quầy"
                                />
                            </label>
                        </div>
                        {paymentMessage && <p className="booking-payment-message">{paymentMessage}</p>}
                        <button className="booking-payment-save" type="submit" disabled={paymentSaving}>
                            {paymentSaving ? "Đang lưu..." : "Lưu trạng thái thanh toán"}
                        </button>
                    </form>

                    <div className="modal-actions">
                        {booking.status === "pending" && (
                            <>
                                <button
                                    className="ghost"
                                    type="button"
                                    disabled={!approvalState.allowed}
                                    title={approvalState.reason}
                                    onClick={onApprove}
                                >
                                    {approvalState.actionLabel}
                                </button>
                                <button className="ghost danger" type="button" onClick={onReject}>
                                    Từ chối
                                </button>
                            </>
                        )}
                        {booking.status !== "cancelled" && (
                            <button className="ghost danger" type="button" onClick={onCancel}>
                                Hủy phiếu
                            </button>
                        )}
                        <button className="ghost" type="button" onClick={onClose}>
                            Đóng
                        </button>
                    </div>
                </div>
            </article>
        </div>
    );
}
