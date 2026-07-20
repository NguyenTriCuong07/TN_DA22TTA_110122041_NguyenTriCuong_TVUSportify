import { useEffect, useMemo, useState } from "react";
import { apiClient } from "../api/client.js";

const currency = new Intl.NumberFormat("vi-VN");

const statusLabels = {
    pending: "Chờ duyệt",
    approved: "Đã duyệt",
    rejected: "Từ chối",
    cancelled: "Đã hủy",
};

const statusColors = {
    pending: "#f3c247",
    approved: "#22b965",
    rejected: "#ef6b59",
    cancelled: "#d74b80",
};

function formatMoney(value) {
    return `${currency.format(Math.round(value || 0))} VND`;
}

function startOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}

function endOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
}

function getDurationHours(startTime, endTime) {
    const diff = new Date(endTime).getTime() - new Date(startTime).getTime();
    return Math.max(diff / 3600000, 1);
}

function isBetween(value, from, to) {
    const date = new Date(value);
    return date >= from && date <= to;
}

function getBookingRevenue(booking, facilityMap) {
    const paidAmount = Number(booking.paidAmount || 0);
    if (paidAmount > 0) {
        return paidAmount;
    }
    const paymentAmount = Number(booking.paymentAmount || 0);
    if (paymentAmount > 0) {
        return paymentAmount;
    }
    const facility = facilityMap[booking.facilityId];
    return (facility?.pricePerHour || 0) * getDurationHours(booking.startTime, booking.endTime);
}

function isSameDay(a, b) {
    const left = new Date(a);
    const right = new Date(b);
    return (
        left.getFullYear() === right.getFullYear() &&
        left.getMonth() === right.getMonth() &&
        left.getDate() === right.getDate()
    );
}

function getHourLabel(hour) {
    return `${String(hour).padStart(2, "0")}:00`;
}

function SummaryTile({ title, value, previous, compareLabel = "Tháng trước" }) {
    return (
        <article className="summary-tile">
            <div className="tile-head">
                <span>{title}</span>
                <strong>Thực tế</strong>
            </div>
            <div className="tile-value">{value}</div>
            <p>{compareLabel} {previous}</p>
        </article>
    );
}

function DonutChart({ data, total }) {
    let offset = 0;
    const gradient = data
        .map((item) => {
            const start = offset;
            const part = total ? (item.value / total) * 100 : 0;
            offset += part;
            return `${item.color} ${start}% ${offset}%`;
        })
        .join(", ");

    return (
        <div className="dashboard-donut" style={{ background: `conic-gradient(${gradient || "#e5e7eb 0 100%"})` }}>
            <div>
                <strong>{total}</strong>
                <span>phiếu</span>
            </div>
        </div>
    );
}

function HorizontalBars({ items, valueLabel }) {
    const max = Math.max(...items.map((item) => item.value), 1);
    return (
        <div className="dashboard-bars">
            {items.map((item) => (
                <div className="dashboard-bar-item" key={item.label}>
                    <div>
                        <span>{item.label}</span>
                        <strong>{valueLabel ? valueLabel(item.value) : item.value}</strong>
                    </div>
                    <em>
                        <i style={{ width: `${(item.value / max) * 100}%`, background: item.color || "#22b965" }} />
                    </em>
                </div>
            ))}
        </div>
    );
}

function VerticalBars({ items }) {
    const max = Math.max(...items.map((item) => item.value), 1);
    const total = items.reduce((sum, item) => sum + item.value, 0);
    const maxItem = items.reduce((best, item) => (item.value > best.value ? item : best), items[0]);
    const todayLabel = new Date().toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
    return (
        <div className="dashboard-column-chart-wrapper">
            <div className="dashboard-column-chart-summary">
                <div className="chart-summary-item">
                    <span className="chart-summary-label">Tổng tuần</span>
                    <strong className="chart-summary-value">{total}</strong>
                    <span className="chart-summary-unit">phiếu đặt</span>
                </div>
                <div className="chart-summary-item chart-summary-highlight">
                    <span className="chart-summary-label">Cao nhất</span>
                    <strong className="chart-summary-value">{maxItem?.value || 0}</strong>
                    <span className="chart-summary-unit">{maxItem?.label || ""}</span>
                </div>
            </div>
            <div className="dashboard-column-chart">
                {items.map((item) => {
                    const isToday = item.label === todayLabel;
                    const isEmpty = item.value === 0;
                    return (
                        <div
                            className={`dashboard-column${isToday ? " dashboard-column--today" : ""}${isEmpty ? " dashboard-column--empty" : ""}`}
                            key={item.label}
                            title={`${item.label}: ${item.value} phiếu đặt`}
                        >
                            <strong className="dashboard-column-value">{item.value}</strong>
                            <div>
                                <i style={{ height: `${Math.max((item.value / max) * 100, item.value ? 12 : 0)}%` }} />
                            </div>
                            <span>{item.label}</span>
                            {isToday && <em className="dashboard-column-today-badge">Hôm nay</em>}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default function DashboardPage() {
    const [bookings, setBookings] = useState([]);
    const [facilities, setFacilities] = useState([]);
    const [maintenance, setMaintenance] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;
        Promise.all([apiClient.getBookings(), apiClient.getFacilities(), apiClient.getMaintenance()])
            .then(([bookingData, facilityData, maintenanceData]) => {
                if (!active) return;
                setBookings(bookingData);
                setFacilities(facilityData);
                setMaintenance(maintenanceData);
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, []);

    const now = new Date();
    const thisMonthStart = startOfMonth(now);
    const thisMonthEnd = endOfMonth(now);
    const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthStart = startOfMonth(lastMonthDate);
    const lastMonthEnd = endOfMonth(lastMonthDate);

    const facilityMap = useMemo(() => {
        return facilities.reduce((acc, facility) => {
            acc[facility._id] = facility;
            return acc;
        }, {});
    }, [facilities]);

    const monthBookings = useMemo(
        () => bookings.filter((item) => isBetween(item.startTime, thisMonthStart, thisMonthEnd)),
        [bookings, thisMonthStart, thisMonthEnd]
    );

    const previousMonthBookings = useMemo(
        () => bookings.filter((item) => isBetween(item.startTime, lastMonthStart, lastMonthEnd)),
        [bookings, lastMonthStart, lastMonthEnd]
    );

    const bookingStatus = useMemo(() => {
        return ["pending", "approved", "rejected", "cancelled"].map((status) => ({
            status,
            label: statusLabels[status],
            value: monthBookings.filter((item) => item.status === status).length,
            color: statusColors[status],
        }));
    }, [monthBookings]);

    const approvedBookings = monthBookings.filter((item) => item.status === "approved");
    const paidBookings = monthBookings.filter((item) => item.paymentStatus === "paid");
    const bookingRevenue = paidBookings.reduce((sum, booking) => sum + getBookingRevenue(booking, facilityMap), 0);
    const previousBookingRevenue = previousMonthBookings
        .filter((item) => item.paymentStatus === "paid")
        .reduce((sum, booking) => sum + getBookingRevenue(booking, facilityMap), 0);
    const monthMaintenance = maintenance.filter((item) => isBetween(item.startTime, thisMonthStart, thisMonthEnd));
    const previousMonthMaintenance = maintenance.filter((item) => isBetween(item.startTime, lastMonthStart, lastMonthEnd));
    const maintenanceExpense = monthMaintenance.reduce((sum, item) => sum + Number(item.cost || 0), 0);
    const previousMaintenanceExpense = previousMonthMaintenance.reduce((sum, item) => sum + Number(item.cost || 0), 0);
    const netProfit = bookingRevenue - maintenanceExpense;
    const previousNetProfit = previousBookingRevenue - previousMaintenanceExpense;
    const todayPaidBookings = paidBookings.filter((item) => isSameDay(item.startTime, now));
    const todayBookingRevenue = todayPaidBookings.reduce((sum, booking) => sum + getBookingRevenue(booking, facilityMap), 0);
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const yesterdayBookingRevenue = bookings
        .filter((item) => item.paymentStatus === "paid" && isSameDay(item.startTime, yesterday))
        .reduce((sum, booking) => sum + getBookingRevenue(booking, facilityMap), 0);

    const topFacilities = useMemo(() => {
        const rows = facilities.map((facility) => {
            const facilityBookings = approvedBookings.filter((booking) => booking.facilityId === facility._id);
            const facilityPaidBookings = paidBookings.filter((booking) => booking.facilityId === facility._id);
            return {
                ...facility,
                bookingCount: facilityBookings.length,
                revenue: facilityPaidBookings.reduce((sum, booking) => sum + getBookingRevenue(booking, facilityMap), 0),
            };
        });
        return rows.sort((a, b) => b.bookingCount - a.bookingCount || b.revenue - a.revenue).slice(0, 3);
    }, [facilities, approvedBookings, paidBookings, facilityMap]);

    const hourlyRevenue = useMemo(() => {
        const grouped = paidBookings.reduce((acc, booking) => {
            const hour = new Date(booking.startTime).getHours();
            const label = getHourLabel(hour);
            if (!acc[label]) {
                acc[label] = { label, value: 0, count: 0, hour };
            }
            acc[label].value += getBookingRevenue(booking, facilityMap);
            acc[label].count += 1;
            return acc;
        }, {});
        return Object.values(grouped).sort((a, b) => a.hour - b.hour);
    }, [paidBookings, facilityMap]);

    const hotTimeSlots = useMemo(() => {
        const grouped = approvedBookings.reduce((acc, booking) => {
            const startHour = new Date(booking.startTime).getHours();
            const endHour = new Date(booking.endTime).getHours();
            const label = `${getHourLabel(startHour)} - ${getHourLabel(endHour)}`;
            if (!acc[label]) {
                acc[label] = { label, count: 0, revenue: 0 };
            }
            acc[label].count += 1;
            if (booking.paymentStatus === "paid") {
                acc[label].revenue += getBookingRevenue(booking, facilityMap);
            }
            return acc;
        }, {});
        return Object.values(grouped).sort((a, b) => b.count - a.count || b.revenue - a.revenue).slice(0, 5);
    }, [approvedBookings, facilityMap]);

    const dailyRevenue = useMemo(() => {
        return Array.from({ length: 7 }, (_, index) => {
            const date = new Date(now);
            date.setDate(now.getDate() - (6 - index));
            const revenue = bookings
                .filter((booking) => booking.paymentStatus === "paid" && isSameDay(booking.startTime, date))
                .reduce((sum, booking) => sum + getBookingRevenue(booking, facilityMap), 0);
            return {
                label: date.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" }),
                value: revenue,
            };
        });
    }, [bookings, facilityMap, now]);

    const topCustomers = useMemo(() => {
        const grouped = approvedBookings.reduce((acc, booking) => {
            const key = booking.requesterName || "Không rõ";
            if (!acc[key]) {
                acc[key] = { name: key, phone: booking.phone || "Đang cập nhật", count: 0, revenue: 0 };
            }
            acc[key].count += 1;
            if (booking.paymentStatus === "paid") {
                acc[key].revenue += getBookingRevenue(booking, facilityMap);
            }
            if (booking.phone) acc[key].phone = booking.phone;
            return acc;
        }, {});
        return Object.values(grouped).sort((a, b) => b.count - a.count || b.revenue - a.revenue).slice(0, 5);
    }, [approvedBookings, facilityMap]);

    const bookingTrend = useMemo(() => {
        const days = Array.from({ length: 7 }, (_, index) => {
            const date = new Date(now);
            date.setDate(now.getDate() - (6 - index));
            const key = date.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
            const value = bookings.filter((booking) => new Date(booking.startTime).toDateString() === date.toDateString()).length;
            return { label: key, value };
        });
        return days;
    }, [bookings, now]);

    const latest = [...bookings].sort((a, b) => new Date(b.createdAt || b.startTime) - new Date(a.createdAt || a.startTime))[0];

    return (
        <section className="admin-dashboard">
            <div className="dashboard-top-grid">
                <article className="admin-card dashboard-chart-card">
                    <h2>Trạng thái phiếu đặt tháng này</h2>
                    <div className="dashboard-donut-layout">
                        <DonutChart data={bookingStatus} total={monthBookings.length} />
                        <div className="status-list compact">
                            {bookingStatus.map((item) => (
                                <div className="status-item" key={item.status}>
                                    <span className="status-dot" style={{ borderColor: item.color }}></span>
                                    <span>{item.label}</span>
                                    <strong>{item.value}</strong>
                                </div>
                            ))}
                        </div>
                    </div>
                </article>

                <article className="admin-card dashboard-chart-card">
                    <h2>Lịch sử đặt sân trong tuần này</h2>
                    <VerticalBars items={bookingTrend} />
                </article>

                <article className="admin-card latest-card">
                    <div className="latest-title">Thông báo mới</div>
                    {latest ? (
                        <div className="latest-item">
                            <strong>{new Date(latest.startTime).toLocaleDateString("vi-VN")}</strong>
                            <span>{latest.courtName || facilityMap[latest.facilityId]?.name || latest.purpose}</span>
                            <em>{statusLabels[latest.status] || latest.status}</em>
                        </div>
                    ) : (
                        <p className="muted">Chưa có thông báo.</p>
                    )}
                </article>
            </div>

            <div className="summary-row">
                <SummaryTile
                    title="Tổng số phiếu đặt sân trong tháng này"
                    value={monthBookings.length}
                    previous={`${previousMonthBookings.length} phiếu đặt sân`}
                />
                <SummaryTile
                    title="Tổng số phiếu đã duyệt trong tháng này"
                    value={approvedBookings.length}
                    previous={`${previousMonthBookings.filter((item) => item.status === "approved").length} phiếu đã duyệt`}
                />
                <SummaryTile title="Doanh thu đặt sân tháng này" value={formatMoney(bookingRevenue)} previous={formatMoney(previousBookingRevenue)} />
                <SummaryTile
                    title="Chi phí bảo trì tháng này"
                    value={formatMoney(maintenanceExpense)}
                    previous={formatMoney(previousMaintenanceExpense)}
                />
                <SummaryTile title="Lợi nhuận ước tính tháng này" value={formatMoney(netProfit)} previous={formatMoney(previousNetProfit)} />
            </div>

            <div className="dashboard-chart-grid">
                <article className="admin-card dashboard-chart-card">
                    <h2>Top sân theo số lượt đặt</h2>
                    <HorizontalBars
                        items={topFacilities.map((item) => ({
                            label: item.name,
                            value: item.bookingCount,
                            color: "#22b965",
                        }))}
                    />
                </article>
                <article className="admin-card dashboard-chart-card">
                    <h2>Doanh thu theo giờ</h2>
                    <HorizontalBars
                        items={hourlyRevenue.map((item) => ({ ...item, color: "#14b8a6" }))}
                        valueLabel={formatMoney}
                    />
                </article>
            </div>

            <div className="dashboard-table-grid">
                <article className="admin-card admin-table-card">
                    <h2>Top 3 sân được đặt nhiều nhất</h2>
                    <div className="admin-table">
                        <div className="admin-table-row admin-table-head">
                            <span>#</span>
                            <span>Tên sân</span>
                            <span>Giá sân</span>
                            <span>Số lần đặt</span>
                            <span>Doanh thu</span>
                        </div>
                        {loading ? (
                            <p className="table-empty">Đang tải dữ liệu...</p>
                        ) : (
                            topFacilities.map((item, index) => (
                                <div className="admin-table-row" key={item._id}>
                                    <span>{index + 1}</span>
                                    <span>{item.name}</span>
                                    <span>{formatMoney(item.pricePerHour)}</span>
                                    <span>{item.bookingCount}</span>
                                    <span>{formatMoney(item.revenue)}</span>
                                </div>
                            ))
                        )}
                    </div>
                </article>

                <article className="admin-card admin-table-card">
                    <h2>Top khung giờ nóng</h2>
                    <div className="admin-table">
                        <div className="admin-table-row admin-table-head">
                            <span>#</span>
                            <span>Khung giờ</span>
                            <span>Số lượt</span>
                            <span>Doanh thu</span>
                            <span>Gợi ý vận hành</span>
                        </div>
                        {hotTimeSlots.slice(0, 3).map((item, index) => (
                            <div className="admin-table-row" key={item.label}>
                                <span>{index + 1}</span>
                                <span>{item.label}</span>
                                <span>{item.count}</span>
                                <span>{formatMoney(item.revenue)}</span>
                                <span>{item.count >= 3 ? "Tăng nhân sự hỗ trợ" : "Theo dõi thêm"}</span>
                            </div>
                        ))}
                    </div>
                </article>
            </div>

            <div className="dashboard-table-grid">
                <article className="admin-card admin-table-card">
                    <h2>Top 5 khách hàng đặt sân nhiều nhất</h2>
                    <div className="admin-table compact">
                        <div className="admin-table-row admin-table-head">
                            <span>#</span>
                            <span>Họ tên khách hàng</span>
                            <span>Số điện thoại</span>
                            <span>Số lượt đặt sân</span>
                            <span>Doanh thu</span>
                        </div>
                        {topCustomers.map((item, index) => (
                            <div className="admin-table-row" key={item.name}>
                                <span>{index + 1}</span>
                                <span>{item.name}</span>
                                <span>{item.phone}</span>
                                <span>{item.count}</span>
                                <span>{formatMoney(item.revenue)}</span>
                            </div>
                        ))}
                    </div>
                </article>
                <article className="admin-card admin-table-card">
                    <h2>Doanh thu đặt sân 7 ngày gần nhất</h2>
                    <div className="admin-table compact">
                        <div className="admin-table-row admin-table-head">
                            <span>#</span>
                            <span>Ngày</span>
                            <span>Doanh thu đặt sân</span>
                            <span>Đánh giá</span>
                            <span>Doanh thu</span>
                        </div>
                        {dailyRevenue.map((item, index) => (
                            <div className="admin-table-row" key={item.label}>
                                <span>{index + 1}</span>
                                <span>{item.label}</span>
                                <span>{formatMoney(item.value)}</span>
                                <span>{item.value > 0 ? "Có phát sinh đặt sân" : "Chưa có doanh thu"}</span>
                                <span>{formatMoney(item.value)}</span>
                            </div>
                        ))}
                    </div>
                </article>
            </div>
        </section>
    );
}
