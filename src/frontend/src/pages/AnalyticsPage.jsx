import { useEffect, useMemo, useState } from "react";
import { apiClient } from "../api/client.js";
import RoleGate from "../components/RoleGate.jsx";

const currency = new Intl.NumberFormat("vi-VN");

function formatMoney(value) {
    return `${currency.format(Math.round(value || 0))} VND`;
}

function getStatusLabel(status) {
    const labels = {
        approved: "Da duyet",
        pending: "Cho duyet",
        rejected: "Tu choi",
        cancelled: "Da huy",
        completed: "Hoan tat",
    };
    return labels[status] || status || "Khong ro";
}

function toMonthValue(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function getMonthBounds(month) {
    const [year, monthIndex] = month.split("-").map(Number);
    const start = new Date(year, monthIndex - 1, 1);
    const end = new Date(year, monthIndex, 0, 23, 59, 59, 999);
    return { start, end };
}

function isBetween(value, from, to) {
    const date = new Date(value);
    return date >= from && date <= to;
}

function getDurationHours(startTime, endTime) {
    const diff = new Date(endTime).getTime() - new Date(startTime).getTime();
    return Math.max(diff / 3600000, 1);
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

function getHourLabel(value) {
    const hour = new Date(value).getHours();
    return `${String(hour).padStart(2, "0")}:00`;
}

function getTimeLabel(value) {
    return new Date(value).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
}

function getDateLabel(value) {
    return new Date(value).toLocaleDateString("vi-VN");
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function buildTable(title, headers, rows) {
    const bodyRows = rows.length ? rows : [headers.map((_, index) => (index === 0 ? "Khong co du lieu" : ""))];

    return `
        <h2>${escapeHtml(title)}</h2>
        <table>
            <thead>
                <tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr>
            </thead>
            <tbody>
                ${bodyRows
                    .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
                    .join("")}
            </tbody>
        </table>
    `;
}

function buildReportHtml(report) {
    return `<!doctype html>
<html>
<head>
    <meta charset="utf-8" />
    <title>${escapeHtml(report.title)}</title>
    <style>
        body { font-family: Arial, sans-serif; color: #172033; margin: 28px; }
        h1 { margin: 0 0 6px; font-size: 24px; }
        h2 { margin: 24px 0 10px; font-size: 17px; color: #168742; }
        p { margin: 0 0 14px; color: #566273; font-weight: 700; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
        th, td { border: 1px solid #d8e1dc; padding: 8px 10px; text-align: left; font-size: 12px; }
        th { background: #eef8f1; color: #173b29; }
        @media print { body { margin: 18mm; } }
    </style>
</head>
<body>
    <h1>${escapeHtml(report.title)}</h1>
    <p>${escapeHtml(report.subtitle)}</p>
    ${buildTable("Tong quan doanh thu", ["Chi so", "Gia tri"], report.summaryRows)}
    ${buildTable("Doanh thu theo ngay", ["Ngay", "Doanh thu"], report.dailyRevenueRows)}
    ${buildTable("Doanh thu theo san", ["San", "So luot", "Doanh thu"], report.facilityRevenueRows)}
    ${buildTable("Chi phi bao tri", ["San", "Ngay", "Noi dung", "Chi phi"], report.maintenanceExpenseRows)}
    ${buildTable("Tan suat su dung theo gio", ["Gio bat dau", "So luot", "Doanh thu"], report.hourlyUsageRows)}
    ${buildTable("Khung gio duoc dat nhieu", ["Khung gio", "So luot", "Doanh thu"], report.hotSlotRows)}
    ${buildTable("Lich su dat san", ["San", "Nguoi dat", "Ngay", "Khung gio", "Trang thai", "Doanh thu uoc tinh"], report.bookingHistoryRows)}
</body>
</html>`;
}

function downloadHtmlAsExcel(report) {
    const blob = new Blob([buildReportHtml(report)], { type: "application/vnd.ms-excel;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bao-cao-tvu-sportify-${report.month}.xls`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

function downloadPrintableReport(report) {
    const blob = new Blob([buildReportHtml(report)], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bao-cao-tvu-sportify-${report.month}-pdf.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

function openPrintablePdf(report) {
    const popup = window.open("", "_blank");
    if (!popup) {
        downloadPrintableReport(report);
        window.alert("Trinh duyet dang chan cua so in PDF. He thong da tai ban bao cao HTML, ban co the mo file va chon In > Luu PDF.");
        return;
    }
    popup.document.write(buildReportHtml(report));
    popup.document.close();
    popup.focus();
    popup.print();
}

function StatCard({ label, value, note }) {
    return (
        <article className="report-stat">
            <span>{label}</span>
            <strong>{value}</strong>
            <em>{note}</em>
        </article>
    );
}

function ChartHeader({ title, description, badge }) {
    return (
        <div className="report-chart-head">
            <div>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
            {badge && <span>{badge}</span>}
        </div>
    );
}

function ReportBars({ items, valueLabel = formatMoney, secondaryLabel, totalValue }) {
    const max = Math.max(...items.map((item) => item.value), 1);
    const total = totalValue ?? items.reduce((sum, item) => sum + item.value, 0);

    return (
        <div className="report-bars">
            {items.map((item) => (
                <div className="report-bar" key={item.label}>
                    <div className="report-bar-label">
                        <span>
                            <b>{item.label}</b>
                            {secondaryLabel && <small>{secondaryLabel(item)}</small>}
                        </span>
                        <span className="report-bar-values">
                            <strong>{valueLabel(item.value)}</strong>
                            {total > 0 && <small>{Math.round((item.value / total) * 100)}% tổng</small>}
                        </span>
                    </div>
                    <em
                        title={`${item.label}: ${valueLabel(item.value)}${secondaryLabel ? ` • ${secondaryLabel(item)}` : ""}`}
                        aria-label={`${item.label}: ${valueLabel(item.value)}`}
                    >
                        <i style={{ width: `${(item.value / max) * 100}%`, background: item.color || "#22b965" }} />
                    </em>
                </div>
            ))}
            <div className="report-bar-scale" aria-hidden="true">
                <span>0</span>
                <span>{valueLabel(max / 2)}</span>
                <span>{valueLabel(max)}</span>
            </div>
        </div>
    );
}

function ReportColumns({ items, valueLabel = formatMoney }) {
    const max = Math.max(...items.map((item) => item.value), 1);

    return (
        <div className="report-column-chart">
            <div className="report-y-axis" aria-hidden="true">
                <span>{valueLabel(max)}</span>
                <span>{valueLabel(max / 2)}</span>
                <span>0</span>
            </div>
            <div className="report-columns">
                {items.map((item) => (
                    <div
                        className="report-column"
                        key={item.label}
                        title={`Ngày ${item.label}: ${valueLabel(item.value)} • ${item.count || 0} lượt`}
                        aria-label={`Ngày ${item.label}: ${valueLabel(item.value)}, ${item.count || 0} lượt`}
                    >
                        <div>
                            <strong>{item.value ? currency.format(item.value) : "0"}</strong>
                            <i style={{ height: `${Math.max((item.value / max) * 100, item.value ? 8 : 0)}%` }} />
                        </div>
                        <span>Ngày {item.label}</span>
                        <small>{item.count || 0} lượt</small>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function AnalyticsPage() {
    const [bookings, setBookings] = useState([]);
    const [facilities, setFacilities] = useState([]);
    const [maintenance, setMaintenance] = useState([]);
    const [selectedMonth, setSelectedMonth] = useState(toMonthValue(new Date()));

    const loadData = () => {
        Promise.all([apiClient.getBookings(), apiClient.getFacilities(), apiClient.getMaintenance()]).then(([bookingData, facilityData, maintenanceData]) => {
            setBookings(bookingData);
            setFacilities(facilityData);
            setMaintenance(maintenanceData);
        });
    };

    useEffect(() => {
        loadData();
    }, []);

    const facilityMap = useMemo(() => {
        return facilities.reduce((acc, facility) => {
            acc[facility._id] = facility;
            return acc;
        }, {});
    }, [facilities]);

    const monthBounds = useMemo(() => getMonthBounds(selectedMonth), [selectedMonth]);

    const paidBookings = useMemo(() => {
        return bookings.filter(
            (booking) =>
                booking.paymentStatus === "paid" &&
                isBetween(booking.startTime, monthBounds.start, monthBounds.end)
        );
    }, [bookings, monthBounds]);

    const bookingRevenue = paidBookings.reduce(
        (sum, booking) => sum + getBookingRevenue(booking, facilityMap),
        0
    );
    const maintenanceInMonth = useMemo(() => {
        return maintenance.filter((item) => isBetween(item.startTime, monthBounds.start, monthBounds.end));
    }, [maintenance, monthBounds]);
    const maintenanceExpense = maintenanceInMonth.reduce((sum, item) => sum + Number(item.cost || 0), 0);
    const netProfit = bookingRevenue - maintenanceExpense;

    const averageRevenue = paidBookings.length ? bookingRevenue / paidBookings.length : 0;

    const facilityRevenueAll = useMemo(() => {
        return facilities
            .map((facility) => {
                const facilityBookings = paidBookings.filter((booking) => booking.facilityId === facility._id);
                return {
                    label: facility.name,
                    value: facilityBookings.reduce((sum, booking) => sum + getBookingRevenue(booking, facilityMap), 0),
                    count: facilityBookings.length,
                };
            })
            .filter((item) => item.value > 0 || item.count > 0)
            .sort((a, b) => b.value - a.value);
    }, [facilities, paidBookings, facilityMap]);

    const facilityRevenue = useMemo(() => facilityRevenueAll.slice(0, 5), [facilityRevenueAll]);

    const dailyRevenueAll = useMemo(() => {
        const daysInMonth = monthBounds.end.getDate();
        return Array.from({ length: daysInMonth }, (_, index) => {
            const day = index + 1;
            const label = String(day).padStart(2, "0");
            const dayBookings = paidBookings.filter((booking) => new Date(booking.startTime).getDate() === day);
            const value = dayBookings.reduce((sum, booking) => sum + getBookingRevenue(booking, facilityMap), 0);
            return { label, value, count: dayBookings.length };
        });
    }, [monthBounds, paidBookings, facilityMap]);

    const dailyRevenue = useMemo(() => dailyRevenueAll.filter((point) => point.value > 0).slice(-10), [dailyRevenueAll]);

    const hourlyRevenue = useMemo(() => {
        const grouped = paidBookings.reduce((acc, booking) => {
            const label = getHourLabel(booking.startTime);
            if (!acc[label]) {
                acc[label] = { label, value: 0, count: 0 };
            }
            acc[label].value += getBookingRevenue(booking, facilityMap);
            acc[label].count += 1;
            return acc;
        }, {});

        return Object.values(grouped).sort((a, b) => Number(a.label.slice(0, 2)) - Number(b.label.slice(0, 2)));
    }, [paidBookings, facilityMap]);

    const allBookingsInMonth = useMemo(() => {
        return bookings.filter((booking) => isBetween(booking.startTime, monthBounds.start, monthBounds.end));
    }, [bookings, monthBounds]);

    const hotSlots = useMemo(() => {
        const grouped = paidBookings.reduce((acc, booking) => {
            const label = `${getTimeLabel(booking.startTime)} - ${getTimeLabel(booking.endTime)}`;
            if (!acc[label]) {
                acc[label] = { label, value: 0, revenue: 0 };
            }
            acc[label].value += 1;
            acc[label].revenue += getBookingRevenue(booking, facilityMap);
            return acc;
        }, {});

        return Object.values(grouped)
            .sort((a, b) => b.value - a.value || b.revenue - a.revenue)
            .slice(0, 5);
    }, [paidBookings, facilityMap]);

    const detailRows = useMemo(() => {
        return paidBookings
            .map((booking) => ({
                id: booking._id,
                courtName: booking.courtName || facilityMap[booking.facilityId]?.name || "Sân",
                customerName: booking.customerName || booking.requesterName || booking.userName || "Khách hàng",
                date: booking.startTime,
                timeSlot: `${getTimeLabel(booking.startTime)} - ${getTimeLabel(booking.endTime)}`,
                amount: getBookingRevenue(booking, facilityMap),
            }))
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    }, [paidBookings, facilityMap]);

    const bookingHistoryRows = useMemo(() => {
        return allBookingsInMonth
            .map((booking) => ({
                id: booking._id,
                courtName: booking.courtName || facilityMap[booking.facilityId]?.name || "San",
                customerName: booking.customerName || booking.requesterName || booking.userName || "Khach hang",
                date: booking.startTime,
                timeSlot: `${getTimeLabel(booking.startTime)} - ${getTimeLabel(booking.endTime)}`,
                status: getStatusLabel(booking.status),
                amount: booking.paymentStatus === "paid" ? getBookingRevenue(booking, facilityMap) : 0,
            }))
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    }, [allBookingsInMonth, facilityMap]);

    const maintenanceExpenseRows = useMemo(() => {
        return maintenanceInMonth
            .map((item) => ({
                id: item._id,
                facilityName: facilityMap[item.facilityId]?.name || "San",
                title: item.title,
                date: item.startTime,
                amount: Number(item.cost || 0),
            }))
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    }, [maintenanceInMonth, facilityMap]);

    const hottestSlot = hotSlots[0];
    const peakDay = dailyRevenue.reduce((peak, item) => (item.value > (peak?.value || 0) ? item : peak), null);
    const peakHour = hourlyRevenue.reduce((peak, item) => (item.value > (peak?.value || 0) ? item : peak), null);

    const exportReport = useMemo(() => {
        const monthText = new Date(`${selectedMonth}-01T00:00:00`).toLocaleDateString("vi-VN", {
            month: "2-digit",
            year: "numeric",
        });

        return {
            month: selectedMonth,
            title: "Bao cao TVU Sportify",
            subtitle: `Thang ${monthText} - xuat ngay ${new Date().toLocaleDateString("vi-VN")}`,
            summaryRows: [
                ["Tong doanh thu dat san", formatMoney(bookingRevenue)],
                ["Tong chi bao tri", formatMoney(maintenanceExpense)],
                ["Loi nhuan uoc tinh", formatMoney(netProfit)],
                ["Tong phieu da thanh toan", `${paidBookings.length} phieu`],
                ["Doanh thu trung binh / phieu", formatMoney(averageRevenue)],
                ["Khung gio nong", hottestSlot ? `${hottestSlot.label} (${hottestSlot.value} luot)` : "Chua co"],
            ],
            dailyRevenueRows: dailyRevenueAll
                .filter((item) => item.value > 0)
                .map((item) => [item.label, formatMoney(item.value)]),
            facilityRevenueRows: facilityRevenueAll.map((item) => [item.label, `${item.count} luot`, formatMoney(item.value)]),
            maintenanceExpenseRows: maintenanceExpenseRows.map((item) => [
                item.facilityName,
                getDateLabel(item.date),
                item.title,
                formatMoney(item.amount),
            ]),
            hourlyUsageRows: hourlyRevenue.map((item) => [item.label, `${item.count} luot`, formatMoney(item.value)]),
            hotSlotRows: hotSlots.map((item) => [item.label, `${item.value} luot`, formatMoney(item.revenue)]),
            bookingHistoryRows: bookingHistoryRows.map((item) => [
                item.courtName,
                item.customerName,
                getDateLabel(item.date),
                item.timeSlot,
                item.status,
                formatMoney(item.amount),
            ]),
        };
    }, [
        selectedMonth,
        bookingRevenue,
        maintenanceExpense,
        netProfit,
        paidBookings.length,
        averageRevenue,
        hottestSlot,
        dailyRevenueAll,
        facilityRevenueAll,
        maintenanceExpenseRows,
        hourlyRevenue,
        hotSlots,
        bookingHistoryRows,
    ]);

    return (
        <RoleGate allowed={["admin", "manager"]}>
            <section className="report-page">
                <div className="report-hero">
                    <div>
                        <p>Báo cáo thống kê</p>
                        <h2>Tổng quan doanh thu theo ngày, giờ và khung giờ nóng</h2>
                    </div>
                    <div className="report-toolbar">
                        <div className="report-filter">
                            <label>
                                Tháng
                                <input type="month" value={selectedMonth} onChange={(event) => setSelectedMonth(event.target.value)} />
                            </label>
                        </div>
                        <div className="report-export-actions" aria-label="Xuất báo cáo">
                            <button type="button" onClick={() => openPrintablePdf(exportReport)}>
                                PDF
                            </button>
                            <button type="button" onClick={() => downloadHtmlAsExcel(exportReport)}>
                                Excel
                            </button>
                        </div>
                    </div>
                </div>

                <div className="report-stat-grid">
                    <StatCard label="Tổng doanh thu đặt sân" value={formatMoney(bookingRevenue)} note="Chỉ tính phiếu đã thanh toán" />
                    <StatCard label="Tổng chi bảo trì" value={formatMoney(maintenanceExpense)} note={`${maintenanceInMonth.length} lịch bảo trì trong tháng`} />
                    <StatCard label="Lợi nhuận ước tính" value={formatMoney(netProfit)} note="Doanh thu đặt sân trừ chi phí bảo trì" />
                    <StatCard label="Doanh thu trung bình / phiếu" value={formatMoney(averageRevenue)} note="Giúp ước lượng hiệu quả mỗi lượt đặt" />
                    <StatCard
                        label="Khung giờ nóng"
                        value={hottestSlot?.label || "Chưa có"}
                        note={hottestSlot ? `${hottestSlot.value} lượt, ${formatMoney(hottestSlot.revenue)}` : "Chưa có dữ liệu"}
                    />
                </div>

                <div className="report-grid">
                    <article className="card report-card">
                        <ChartHeader
                            title="Doanh thu theo ngày"
                            description={`Hiển thị ${dailyRevenue.length} ngày gần nhất có doanh thu`}
                            badge={peakDay ? `Cao nhất: ngày ${peakDay.label}` : "Chưa có dữ liệu"}
                        />
                        <ReportColumns items={dailyRevenue.length ? dailyRevenue : [{ label: "0", value: 0 }]} />
                        <p className="report-chart-note">Đơn vị: VND • Số trên cột là doanh thu, bên dưới là số lượt đặt đã thanh toán.</p>
                    </article>
                    <article className="card report-card">
                        <ChartHeader
                            title="Doanh thu theo giờ"
                            description="Phân bổ theo giờ bắt đầu của phiếu đặt"
                            badge={peakHour ? `Hiệu quả nhất: ${peakHour.label}` : "Chưa có dữ liệu"}
                        />
                        <ReportBars
                            items={hourlyRevenue.length ? hourlyRevenue : [{ label: "Chưa có dữ liệu", value: 0, count: 0 }]}
                            secondaryLabel={(item) => `${item.count || 0} lượt đặt`}
                            totalValue={bookingRevenue}
                        />
                    </article>
                </div>

                <div className="report-grid">
                    <article className="card report-card">
                        <ChartHeader
                            title="Top sân theo doanh thu"
                            description="Xếp hạng tối đa 5 sân dựa trên phiếu đã thanh toán"
                            badge={facilityRevenue[0] ? `Dẫn đầu: ${facilityRevenue[0].label}` : "Chưa có dữ liệu"}
                        />
                        <ReportBars
                            items={facilityRevenue.length ? facilityRevenue : [{ label: "Chưa có dữ liệu", value: 0, count: 0 }]}
                            secondaryLabel={(item) => `${item.count || 0} lượt đặt`}
                            totalValue={bookingRevenue}
                        />
                    </article>
                    <article className="card report-card">
                        <ChartHeader
                            title="Top khung giờ được đặt nhiều nhất"
                            description="Xếp hạng theo số lượt, ưu tiên doanh thu khi bằng nhau"
                            badge={hottestSlot ? `Khung giờ nóng: ${hottestSlot.label}` : "Chưa có dữ liệu"}
                        />
                        <ReportBars
                            items={hotSlots.length ? hotSlots : [{ label: "Chưa có dữ liệu", value: 0, revenue: 0 }]}
                            valueLabel={(value) => `${value} lượt`}
                            secondaryLabel={(item) => `${formatMoney(item.revenue)} doanh thu`}
                            totalValue={paidBookings.length}
                        />
                    </article>
                </div>

                <article className="card report-card">
                    <div className="report-table-head">
                        <h3>Chi tiết doanh thu đặt sân</h3>
                        <span>{detailRows.length} phiếu đã thanh toán</span>
                    </div>
                    <div className="table report-table">
                        <div className="table-row table-head">
                            <span>Sân</span>
                            <span>Người đặt</span>
                            <span>Ngày</span>
                            <span>Khung giờ</span>
                            <span>Doanh thu</span>
                        </div>
                        {detailRows.map((item) => (
                            <div className="table-row" key={item.id}>
                                <span>{item.courtName}</span>
                                <span>{item.customerName}</span>
                                <span>{new Date(item.date).toLocaleDateString("vi-VN")}</span>
                                <span>{item.timeSlot}</span>
                                <span>{formatMoney(item.amount)}</span>
                            </div>
                        ))}
                        {detailRows.length === 0 && (
                            <div className="table-row empty-row">
                                <span>Chưa có dữ liệu đặt sân phù hợp với bộ lọc.</span>
                            </div>
                        )}
                    </div>
                </article>

                <article className="card report-card">
                    <div className="report-table-head">
                        <h3>Chi tiết chi phí bảo trì</h3>
                        <span>{maintenanceExpenseRows.length} khoản chi</span>
                    </div>
                    <div className="table report-table">
                        <div className="table-row table-head">
                            <span>Sân</span>
                            <span>Ngày</span>
                            <span>Nội dung</span>
                            <span>Chi phí</span>
                        </div>
                        {maintenanceExpenseRows.map((item) => (
                            <div className="table-row" key={item.id}>
                                <span>{item.facilityName}</span>
                                <span>{new Date(item.date).toLocaleDateString("vi-VN")}</span>
                                <span>{item.title}</span>
                                <span>{formatMoney(item.amount)}</span>
                            </div>
                        ))}
                        {maintenanceExpenseRows.length === 0 && (
                            <div className="table-row empty-row">
                                <span>Chưa có khoản chi bảo trì phù hợp với bộ lọc.</span>
                            </div>
                        )}
                    </div>
                </article>
            </section>
        </RoleGate>
    );
}
