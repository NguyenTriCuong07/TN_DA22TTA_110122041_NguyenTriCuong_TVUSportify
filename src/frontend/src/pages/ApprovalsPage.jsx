import { useEffect, useMemo, useState } from "react";
import { apiClient } from "../api/client.js";
import RoleGate from "../components/RoleGate.jsx";
import { getBookingApprovalState } from "../utils/bookingApproval.js";

const statusLabels = {
    pending: "Chờ duyệt",
    approved: "Đã duyệt",
    rejected: "Từ chối",
    cancelled: "Đã hủy",
};

const emptyScheduleForm = {
    facilityId: "",
    requesterName: "",
    phone: "",
    email: "",
    purpose: "Giao hữu",
    requestType: "Sân nguyên",
    date: "",
    startTime: "07:00",
    endTime: "08:00",
    status: "approved",
    notes: "",
};

const hourOptions = Array.from({ length: 24 }, (_, hour) => `${String(hour).padStart(2, "0")}:00`);

function getTodayInputValue() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function getDateRangeFilters(date) {
    return {
        from: new Date(`${date}T00:00:00`).toISOString(),
        to: new Date(`${date}T23:59:59`).toISOString(),
    };
}

function buildDateTime(dateValue, timeValue) {
    return new Date(`${dateValue}T${timeValue}:00`).toISOString();
}

function buildLocalDateTime(dateValue, timeValue) {
    return new Date(`${dateValue}T${timeValue}:00`);
}

function isBeforeCurrentDateTime(dateValue, timeValue) {
    return buildLocalDateTime(dateValue, timeValue).getTime() < Date.now();
}

function getInputDate(value) {
    if (!value) {
        return "";
    }
    const date = new Date(value);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function getInputTime(value) {
    if (!value) {
        return "";
    }
    const date = new Date(value);
    return `${String(date.getHours()).padStart(2, "0")}:00`;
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

function normalizeText(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function isMatchingBooking(booking) {
    const requestType = normalizeText(booking.requestType || getNoteValue(booking.notes, "Yêu cầu"));
    if (requestType) {
        return requestType.includes("san ghep") || requestType.includes("san cap");
    }
    const text = normalizeText(`${booking.purpose || ""} ${booking.notes || ""}`);
    return text.includes("san ghep") || text.includes("san cap") || text.includes("tim doi");
}

function formatDateRange(startTime, endTime) {
    if (!startTime || !endTime) {
        return "Đang cập nhật";
    }
    return `${new Date(startTime).toLocaleString("vi-VN")} - ${new Date(endTime).toLocaleString("vi-VN")}`;
}

function formatTimeRange(startTime, endTime) {
    const start = new Date(startTime).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    const end = new Date(endTime).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    return `${start} - ${end}`;
}

function getBookingFacilityId(booking) {
    if (!booking?.facilityId) {
        return "";
    }
    if (typeof booking.facilityId === "string") {
        return booking.facilityId;
    }
    return booking.facilityId._id || "";
}

function getBookingOriginalFacilityId(booking) {
    if (!booking?.originalFacilityId) {
        return "";
    }
    if (typeof booking.originalFacilityId === "string") {
        return booking.originalFacilityId;
    }
    return booking.originalFacilityId._id || "";
}

function getFacilityName(booking, facilityMap) {
    const facilityId = getBookingFacilityId(booking);
    return booking.courtName || getNoteValue(booking.notes, "Tên sân") || facilityMap[facilityId]?.name || facilityId;
}

function getRequestType(booking) {
    return booking.requestType || getNoteValue(booking.notes, "Yêu cầu") || "Chưa cập nhật";
}

function getTimelineKey(booking) {
    return [
        getBookingFacilityId(booking),
        new Date(booking.startTime).getTime(),
        new Date(booking.endTime).getTime(),
        isMatchingBooking(booking) ? "matching" : "exclusive",
    ].join("|");
}

function areFacilitiesCompatibleForPairing(firstFacility, secondFacility) {
    if (!firstFacility || !secondFacility || firstFacility._id === secondFacility._id) {
        return false;
    }

    const firstParentId =
        typeof firstFacility.parentFacilityId === "string"
            ? firstFacility.parentFacilityId
            : firstFacility.parentFacilityId?._id;
    const secondParentId =
        typeof secondFacility.parentFacilityId === "string"
            ? secondFacility.parentFacilityId
            : secondFacility.parentFacilityId?._id;

    return Boolean(
        firstParentId &&
        firstParentId === secondParentId &&
        normalizeText(firstFacility.type) === normalizeText(secondFacility.type) &&
        normalizeText(firstFacility.courtType) === normalizeText(secondFacility.courtType)
    );
}

function getActiveGroupBookings(group) {
    return group.bookings.filter(
        (booking) => booking.status !== "rejected" && booking.status !== "cancelled"
    );
}

function getCourtUsageState(group, nowValue = Date.now()) {
    const activeBookings = getActiveGroupBookings(group);
    const approvedCount = activeBookings.filter((booking) => booking.status === "approved").length;
    const isMatching = group.requestType === "Sân ghép";
    const isReadyToUse = isMatching ? approvedCount >= 2 : approvedCount >= 1;

    if (!isReadyToUse) {
        if (isMatching && activeBookings.length < 2) {
            return {
                key: "waiting",
                label: "Chờ đội ghép",
                description: "Sân ghép chưa đủ 2 đội nên chưa sẵn sàng sử dụng.",
            };
        }
        return {
            key: "waiting",
            label: "Chờ duyệt",
            description: "Phiếu chưa được duyệt đủ để đưa sân vào sử dụng.",
        };
    }

    const start = new Date(group.startTime).getTime();
    const end = new Date(group.endTime).getTime();
    if (nowValue < start) {
        return {
            key: "upcoming",
            label: "Sắp diễn ra",
            description: "Sân đã sẵn sàng và đang chờ đến giờ sử dụng.",
        };
    }
    if (nowValue >= end) {
        return {
            key: "finished",
            label: "Đã kết thúc",
            description: "Khung giờ sử dụng sân đã kết thúc.",
        };
    }
    return {
        key: "in-use",
        label: "Đang sử dụng",
        description: "Sân đang được sử dụng trong khung giờ hiện tại.",
    };
}

export default function ApprovalsPage() {
    const [pending, setPending] = useState([]);
    const [timelineBookings, setTimelineBookings] = useState([]);
    const [facilities, setFacilities] = useState([]);
    const [timelineDate, setTimelineDate] = useState(getTodayInputValue());
    const [timelineFacilityId, setTimelineFacilityId] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [pairingKey, setPairingKey] = useState("");
    const [editingBookingId, setEditingBookingId] = useState("");
    const [currentTime, setCurrentTime] = useState(Date.now());
    const [scheduleForm, setScheduleForm] = useState({
        ...emptyScheduleForm,
        date: getTodayInputValue(),
    });

    const facilityMap = useMemo(() => {
        return facilities.reduce((acc, facility) => {
            acc[facility._id] = facility;
            return acc;
        }, {});
    }, [facilities]);

    const filteredTimelineBookings = useMemo(() => {
        return timelineBookings
            .filter((booking) => !timelineFacilityId || getBookingFacilityId(booking) === timelineFacilityId)
            .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
    }, [timelineBookings, timelineFacilityId]);

    const timelineGroups = useMemo(() => {
        const groups = filteredTimelineBookings.reduce((acc, booking) => {
            const key = getTimelineKey(booking);
            if (!acc[key]) {
                acc[key] = {
                    key,
                    facilityId: getBookingFacilityId(booking),
                    courtName: getFacilityName(booking, facilityMap),
                    startTime: booking.startTime,
                    endTime: booking.endTime,
                    requestType: isMatchingBooking(booking) ? "Sân ghép" : "Sân nguyên",
                    bookings: [],
                };
            }
            acc[key].bookings.push(booking);
            return acc;
        }, {});

        return Object.values(groups).sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
    }, [facilityMap, filteredTimelineBookings]);

    const visibleTimelineGroups = useMemo(() => {
        return timelineGroups.filter((group) => getActiveGroupBookings(group).length > 0);
    }, [timelineGroups]);

    const proactivePairSuggestions = useMemo(() => {
        const openSlots = Object.values(
            timelineBookings.reduce((acc, booking) => {
                if (
                    !isMatchingBooking(booking) ||
                    booking.pairedBookingId ||
                    booking.status === "rejected" ||
                    booking.status === "cancelled"
                ) {
                    return acc;
                }
                const facilityId = getBookingFacilityId(booking);
                const key = [
                    facilityId,
                    new Date(booking.startTime).getTime(),
                    new Date(booking.endTime).getTime(),
                ].join("|");
                if (!acc[key]) {
                    acc[key] = [];
                }
                acc[key].push(booking);
                return acc;
            }, {})
        )
            .filter((bookings) => bookings.length === 1)
            .map(([booking]) => booking);

        const suggestions = [];
        for (let firstIndex = 0; firstIndex < openSlots.length; firstIndex += 1) {
            for (let secondIndex = firstIndex + 1; secondIndex < openSlots.length; secondIndex += 1) {
                const firstBooking = openSlots[firstIndex];
                const secondBooking = openSlots[secondIndex];
                const firstFacilityId = getBookingFacilityId(firstBooking);
                const secondFacilityId = getBookingFacilityId(secondBooking);
                const sameTime =
                    new Date(firstBooking.startTime).getTime() === new Date(secondBooking.startTime).getTime() &&
                    new Date(firstBooking.endTime).getTime() === new Date(secondBooking.endTime).getTime();

                if (
                    sameTime &&
                    areFacilitiesCompatibleForPairing(
                        facilityMap[firstFacilityId],
                        facilityMap[secondFacilityId]
                    ) &&
                    (!timelineFacilityId ||
                        firstFacilityId === timelineFacilityId ||
                        secondFacilityId === timelineFacilityId)
                ) {
                    suggestions.push({
                        key: [firstBooking._id, secondBooking._id].sort().join("|"),
                        firstBooking,
                        secondBooking,
                        firstFacility: facilityMap[firstFacilityId],
                        secondFacility: facilityMap[secondFacilityId],
                    });
                }
            }
        }
        return suggestions;
    }, [facilityMap, timelineBookings, timelineFacilityId]);

    const courtUsageStats = useMemo(() => {
        return visibleTimelineGroups.reduce(
            (acc, group) => {
                const state = getCourtUsageState(group, currentTime);
                acc[state.key] += 1;
                return acc;
            },
            { "in-use": 0, upcoming: 0, waiting: 0, finished: 0 }
        );
    }, [visibleTimelineGroups, currentTime]);

    useEffect(() => {
        const timer = window.setInterval(() => setCurrentTime(Date.now()), 30000);
        return () => window.clearInterval(timer);
    }, []);

    const loadData = async (nextDate = timelineDate) => {
        setLoading(true);
        try {
            const dateFilters = getDateRangeFilters(nextDate);
            const [pendingData, timelineData, facilityData] = await Promise.all([
                apiClient.getBookings("pending"),
                apiClient.getBookings(dateFilters),
                apiClient.getFacilities(),
            ]);
            setPending(pendingData);
            setTimelineBookings(timelineData);
            setFacilities(facilityData);
        } catch (err) {
            setMessage(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData(timelineDate);
    }, []);

    useEffect(() => {
        loadData(timelineDate);
    }, [timelineDate]);

    const updateScheduleForm = (field, value) => {
        setScheduleForm((prev) => ({ ...prev, [field]: value }));
    };

    const resetScheduleForm = () => {
        setEditingBookingId("");
        setScheduleForm({ ...emptyScheduleForm, date: timelineDate || getTodayInputValue() });
    };

    const editSchedule = (booking) => {
        const facilityId = getBookingFacilityId(booking);
        setEditingBookingId(booking._id);
        setScheduleForm({
            facilityId,
            requesterName: booking.requesterName || "",
            phone: booking.phone || getNoteValue(booking.notes, "Số điện thoại") || "",
            email: booking.email || getNoteValue(booking.notes, "Email") || "",
            purpose: booking.purpose || "Giao hữu",
            requestType: isMatchingBooking(booking) ? "Sân ghép" : "Sân nguyên",
            date: getInputDate(booking.startTime),
            startTime: getInputTime(booking.startTime),
            endTime: getInputTime(booking.endTime),
            status: booking.status || "pending",
            notes: booking.notes || "",
        });
        setMessage("");
    };

    const buildSchedulePayload = () => {
        const facility = facilityMap[scheduleForm.facilityId];
        return {
            facilityId: scheduleForm.facilityId,
            requesterName: scheduleForm.requesterName,
            purpose: scheduleForm.purpose,
            courtName: facility?.name || "",
            requestType: scheduleForm.requestType,
            phone: scheduleForm.phone,
            email: scheduleForm.email,
            paymentMethod: "direct",
            startTime: buildDateTime(scheduleForm.date, scheduleForm.startTime),
            endTime: buildDateTime(scheduleForm.date, scheduleForm.endTime),
            notes: [
                `Tên sân: ${facility?.name || ""}`,
                `Yêu cầu: ${scheduleForm.requestType}`,
                `Nguồn hiển thị timeline: Quản lý lịch thi đấu`,
                scheduleForm.notes,
            ]
                .filter(Boolean)
                .join("\n"),
        };
    };

    const submitSchedule = async (event) => {
        event.preventDefault();
        setMessage("");
        if (!scheduleForm.date || !scheduleForm.startTime || !scheduleForm.endTime) {
            setMessage("Vui lòng chọn đầy đủ ngày, giờ bắt đầu và giờ kết thúc.");
            return;
        }
        if (!scheduleForm.startTime.endsWith(":00") || !scheduleForm.endTime.endsWith(":00")) {
            setMessage("Vui lòng chỉ chọn giờ chẵn, phút phải là 00.");
            return;
        }
        if (scheduleForm.date < getTodayInputValue()) {
            setMessage("Ngày thi đấu không được trước ngày hiện tại.");
            return;
        }
        if (scheduleForm.endTime <= scheduleForm.startTime) {
            setMessage("Giờ kết thúc phải sau giờ bắt đầu.");
            return;
        }
        if (isBeforeCurrentDateTime(scheduleForm.date, scheduleForm.startTime)) {
            setMessage("Giờ bắt đầu không được nằm trong quá khứ.");
            return;
        }
        try {
            const payload = buildSchedulePayload();
            if (editingBookingId) {
                await apiClient.updateBooking(editingBookingId, payload);
                await apiClient.updateBookingStatus(editingBookingId, {
                    status: scheduleForm.status,
                    notes: payload.notes,
                });
                setMessage("Đã cập nhật lịch thi đấu trên timeline.");
            } else {
                const createdBooking = await apiClient.createBooking(payload);
                if (scheduleForm.status !== "pending") {
                    await apiClient.updateBookingStatus(createdBooking._id, {
                        status: scheduleForm.status,
                        notes: payload.notes,
                    });
                }
                setMessage("Đã tạo lịch thi đấu mới trên timeline.");
            }
            resetScheduleForm();
            loadData(scheduleForm.date || timelineDate);
        } catch (err) {
            setMessage(err.message);
        }
    };

    const updateStatus = async (id, status) => {
        setMessage("");
        try {
            await apiClient.updateBookingStatus(id, { status });
            setMessage(`Yêu cầu: ${statusLabels[status] || status}.`);
            loadData(timelineDate);
        } catch (err) {
            setMessage(err.message);
        }
    };

    const cancelSchedule = async (id) => {
        const confirmed = window.confirm("Hủy lịch này khỏi timeline public?");
        if (!confirmed) {
            return;
        }
        setMessage("");
        try {
            await apiClient.updateBookingStatus(id, { status: "cancelled" });
            setMessage("Đã hủy lịch khỏi timeline public.");
            loadData(timelineDate);
        } catch (err) {
            setMessage(err.message);
        }
    };

    const pairMatchingGroup = async (group) => {
        const pairCandidates = group.bookings.filter((booking) => booking.status !== "rejected" && booking.status !== "cancelled");
        if (pairCandidates.length !== 2) {
            setMessage("Sân ghép cần đúng 2 đội trong cùng sân và cùng khung giờ để ghép.");
            return;
        }

        await pairMatchingBookings(pairCandidates[0], pairCandidates[1], group.facilityId);
    };

    const pairMatchingBookings = async (firstBooking, secondBooking, destinationFacilityId) => {
        const destinationName = facilityMap[destinationFacilityId]?.name || "sân đã chọn";
        const confirmed = window.confirm(
            `Ghép đội ${firstBooking.requesterName} và ${secondBooking.requesterName} về ${destinationName}? Sân còn lại sẽ được giải phóng.`
        );
        if (!confirmed) {
            return;
        }

        const requestKey = [firstBooking._id, secondBooking._id, destinationFacilityId].join("|");
        setMessage("");
        setPairingKey(requestKey);
        try {
            const result = await apiClient.pairMatchingBookings({
                firstBookingId: firstBooking._id,
                secondBookingId: secondBooking._id,
                destinationFacilityId,
            });
            setMessage(result?.message || `Đã ghép hai đội về ${destinationName}.`);
            await loadData(timelineDate);
        } catch (err) {
            setMessage(err.message);
        } finally {
            setPairingKey("");
        }
    };

    return (
        <RoleGate allowed={["admin", "manager"]}>
            <section className="grid-stack approvals-page">
                <div className="card schedule-admin-card">
                    <div className="approval-section-head">
                        <div>
                            <h2>Quản lý lịch thi đấu</h2>
                        </div>
                        <div className="approval-timeline-actions">
                            <input
                                type="date"
                                min={getTodayInputValue()}
                                value={timelineDate}
                                onChange={(event) => {
                                    setTimelineDate(event.target.value);
                                    setScheduleForm((prev) => ({ ...prev, date: event.target.value }));
                                }}
                            />
                            <select value={timelineFacilityId} onChange={(event) => setTimelineFacilityId(event.target.value)}>
                                <option value="">Tất cả sân</option>
                                {facilities.map((facility) => (
                                    <option key={facility._id} value={facility._id}>
                                        {facility.name}
                                    </option>
                                ))}
                            </select>
                            <button className="ghost" type="button" onClick={() => loadData(timelineDate)}>
                                Làm mới
                            </button>
                        </div>
                    </div>

                    {message && <div className="notice">{message}</div>}

                    <form className="schedule-crud-form" onSubmit={submitSchedule}>
                        <label>
                            Sân
                            <select
                                value={scheduleForm.facilityId}
                                onChange={(event) => updateScheduleForm("facilityId", event.target.value)}
                                required
                            >
                                <option value="">Chọn sân</option>
                                {facilities.map((facility) => (
                                    <option key={facility._id} value={facility._id}>
                                        {facility.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Người/đội đặt
                            <input
                                value={scheduleForm.requesterName}
                                onChange={(event) => updateScheduleForm("requesterName", event.target.value)}
                                required
                            />
                        </label>
                        <label>
                            Số điện thoại
                            <input value={scheduleForm.phone} onChange={(event) => updateScheduleForm("phone", event.target.value)} />
                        </label>
                        <label>
                            Email
                            <input
                                type="email"
                                value={scheduleForm.email}
                                onChange={(event) => updateScheduleForm("email", event.target.value)}
                            />
                        </label>
                        <label>
                            Ngày
                            <input
                                type="date"
                                min={getTodayInputValue()}
                                value={scheduleForm.date}
                                onChange={(event) => updateScheduleForm("date", event.target.value)}
                                required
                            />
                        </label>
                        <label>
                            Bắt đầu
                            <select
                                value={scheduleForm.startTime}
                                onChange={(event) => updateScheduleForm("startTime", event.target.value)}
                                required
                            >
                                {hourOptions.map((hour) => (
                                    <option key={hour} value={hour}>
                                        {hour.replace(":00", "H00")}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Kết thúc
                            <select
                                value={scheduleForm.endTime}
                                onChange={(event) => updateScheduleForm("endTime", event.target.value)}
                                required
                            >
                                {hourOptions.map((hour) => (
                                    <option key={hour} value={hour}>
                                        {hour.replace(":00", "H00")}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Loại lịch
                            <select value={scheduleForm.requestType} onChange={(event) => updateScheduleForm("requestType", event.target.value)}>
                                <option value="Sân nguyên">Sân nguyên</option>
                                <option value="Sân ghép">Sân ghép</option>
                            </select>
                        </label>
                        <label>
                            Mục đích
                            <select value={scheduleForm.purpose} onChange={(event) => updateScheduleForm("purpose", event.target.value)}>
                                <option value="Tập luyện">Tập luyện</option>
                                <option value="Thi đấu">Thi đấu</option>
                                <option value="Giao hữu">Giao hữu</option>
                                <option value="Sự kiện">Sự kiện</option>
                                <option value="Khác">Khác</option>
                            </select>
                        </label>
                        <label>
                            Trạng thái hiển thị
                            <select value={scheduleForm.status} onChange={(event) => updateScheduleForm("status", event.target.value)}>
                                <option value="approved">Đã duyệt</option>
                                <option value="pending">Chờ duyệt</option>
                                <option value="rejected">Từ chối</option>
                                <option value="cancelled">Đã hủy</option>
                            </select>
                        </label>
                        <label className="schedule-form-wide">
                            Ghi chú hiển thị/quản trị
                            <textarea
                                rows={3}
                                value={scheduleForm.notes}
                                onChange={(event) => updateScheduleForm("notes", event.target.value)}
                            />
                        </label>
                        <div className="schedule-form-actions">
                            <button className="primary-action" type="submit">
                                {editingBookingId ? "Cập nhật lịch" : "Tạo lịch"}
                            </button>
                            <button className="ghost" type="button" onClick={resetScheduleForm}>
                                Làm mới form
                            </button>
                        </div>
                    </form>
                </div>

                <div className="card approval-timeline-card">
                    <div className="approval-section-head">
                        <div>
                            <h2>Bảng timeline public</h2>
                            <p>Quản lý toàn bộ lịch đã đặt, bao gồm Sân nguyên và Sân ghép.</p>
                        </div>
                    </div>

                    <div className="court-usage-summary" aria-label="Tổng quan trạng thái sử dụng sân">
                        <article className="in-use">
                            <span>Đang sử dụng</span>
                            <strong>{courtUsageStats["in-use"]}</strong>
                        </article>
                        <article className="upcoming">
                            <span>Sắp diễn ra</span>
                            <strong>{courtUsageStats.upcoming}</strong>
                        </article>
                        <article className="waiting">
                            <span>Chờ xử lý</span>
                            <strong>{courtUsageStats.waiting}</strong>
                        </article>
                        <article className="finished">
                            <span>Đã kết thúc</span>
                            <strong>{courtUsageStats.finished}</strong>
                        </article>
                    </div>

                    <section className="proactive-pairing-panel" aria-labelledby="proactive-pairing-title">
                        <div className="proactive-pairing-heading">
                            <div>
                                <span>Đề xuất tối ưu sân</span>
                                <h3 id="proactive-pairing-title">Ghép sân chủ động</h3>
                                <p>
                                    Hai đội cùng giờ đang đặt ở hai sân con khác nhau. Chọn sân sử dụng để
                                    giải phóng sân còn lại.
                                </p>
                            </div>
                            <strong>{proactivePairSuggestions.length}</strong>
                        </div>

                        {proactivePairSuggestions.length > 0 ? (
                            <div className="proactive-pairing-list">
                                {proactivePairSuggestions.map((suggestion) => {
                                    const firstApproval = getBookingApprovalState(
                                        suggestion.firstBooking.startTime,
                                        suggestion.firstBooking.endTime
                                    );
                                    const secondApproval = getBookingApprovalState(
                                        suggestion.secondBooking.startTime,
                                        suggestion.secondBooking.endTime
                                    );
                                    const canPair = firstApproval.allowed && secondApproval.allowed;
                                    const pairReason = firstApproval.reason || secondApproval.reason || "";
                                    const firstRequestKey = [
                                        suggestion.firstBooking._id,
                                        suggestion.secondBooking._id,
                                        suggestion.firstFacility._id,
                                    ].join("|");
                                    const secondRequestKey = [
                                        suggestion.firstBooking._id,
                                        suggestion.secondBooking._id,
                                        suggestion.secondFacility._id,
                                    ].join("|");

                                    return (
                                        <article className="proactive-pairing-card" key={suggestion.key}>
                                            <div className="proactive-pairing-time">
                                                <span>Cùng khung giờ</span>
                                                <strong>
                                                    {formatTimeRange(
                                                        suggestion.firstBooking.startTime,
                                                        suggestion.firstBooking.endTime
                                                    )}
                                                </strong>
                                            </div>
                                            <div className="proactive-pairing-teams">
                                                <div>
                                                    <span>{suggestion.firstFacility.name}</span>
                                                    <strong>{suggestion.firstBooking.requesterName}</strong>
                                                    <em>{statusLabels[suggestion.firstBooking.status]}</em>
                                                </div>
                                                <b aria-hidden="true">⇄</b>
                                                <div>
                                                    <span>{suggestion.secondFacility.name}</span>
                                                    <strong>{suggestion.secondBooking.requesterName}</strong>
                                                    <em>{statusLabels[suggestion.secondBooking.status]}</em>
                                                </div>
                                            </div>
                                            <div className="proactive-pairing-actions">
                                                <span>Chọn sân sử dụng</span>
                                                <div>
                                                    <button
                                                        className="primary-action"
                                                        type="button"
                                                        disabled={!canPair || Boolean(pairingKey)}
                                                        title={!canPair ? pairReason : ""}
                                                        onClick={() =>
                                                            pairMatchingBookings(
                                                                suggestion.firstBooking,
                                                                suggestion.secondBooking,
                                                                suggestion.firstFacility._id
                                                            )
                                                        }
                                                    >
                                                        {pairingKey === firstRequestKey
                                                            ? "Đang ghép..."
                                                            : `Ghép về ${suggestion.firstFacility.name}`}
                                                    </button>
                                                    <button
                                                        className="primary-action"
                                                        type="button"
                                                        disabled={!canPair || Boolean(pairingKey)}
                                                        title={!canPair ? pairReason : ""}
                                                        onClick={() =>
                                                            pairMatchingBookings(
                                                                suggestion.firstBooking,
                                                                suggestion.secondBooking,
                                                                suggestion.secondFacility._id
                                                            )
                                                        }
                                                    >
                                                        {pairingKey === secondRequestKey
                                                            ? "Đang ghép..."
                                                            : `Ghép về ${suggestion.secondFacility.name}`}
                                                    </button>
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="proactive-pairing-empty">
                                Chưa có hai đội cùng khung giờ ở các sân con tương thích để ghép.
                            </p>
                        )}
                    </section>

                    <div className="matching-timeline-list" aria-busy={loading}>
                        {visibleTimelineGroups.map((group) => {
                            const activeBookings = getActiveGroupBookings(group);
                            const approvedCount = activeBookings.filter((booking) => booking.status === "approved").length;
                            const isMatching = group.requestType === "Sân ghép";
                            const isPairReady = isMatching && activeBookings.length === 2;
                            const isPaired = isPairReady && approvedCount === 2;
                            const approvalState = getBookingApprovalState(group.startTime, group.endTime);
                            const usageState = getCourtUsageState(group, currentTime);

                            return (
                                <article
                                    className={`matching-timeline-item ${isPaired ? "paired" : ""} ${
                                        isMatching ? "matching" : "exclusive"
                                    } usage-${usageState.key}`}
                                    key={group.key}
                                >
                                    <div className="matching-timeline-main">
                                        <div className="matching-timeline-topline">
                                            <span>{group.courtName}</span>
                                            <em className={`court-usage-badge ${usageState.key}`}>
                                                <i aria-hidden="true" />
                                                {usageState.label}
                                            </em>
                                        </div>
                                        <h3>{formatTimeRange(group.startTime, group.endTime)}</h3>
                                        <p>
                                            {isMatching
                                                ? isPaired
                                                    ? "Sân ghép đã ghép đủ 2 đội"
                                                    : isPairReady
                                                        ? "2 đội đang được ghép, chờ quản lý xác nhận"
                                                        : "Sân ghép đang chờ thêm 1 đội"
                                                 : "Sân nguyên đã được bao sân trong khung giờ này"}
                                        </p>
                                        <small className="court-usage-description">{usageState.description}</small>
                                    </div>
                                    <div className="matching-team-list">
                                        {activeBookings.map((booking, index) => (
                                            <div className="matching-team-card" key={booking._id}>
                                                <span>{isMatching ? `Đội ${index + 1}` : "Người đặt"}</span>
                                                <strong>{booking.requesterName}</strong>
                                                <em>{statusLabels[booking.status] || booking.status}</em>
                                                {booking.pairedBookingId && getBookingOriginalFacilityId(booking) && (
                                                    <small className="pairing-origin-note">
                                                        {getBookingOriginalFacilityId(booking) === group.facilityId
                                                            ? `Giữ tại ${group.courtName}`
                                                            : `Chuyển từ ${
                                                                facilityMap[getBookingOriginalFacilityId(booking)]?.name ||
                                                                "sân ban đầu"
                                                            }`}
                                                    </small>
                                                )}
                                                <div className="timeline-row-actions">
                                                    <button className="ghost" type="button" onClick={() => editSchedule(booking)}>
                                                        Sửa
                                                    </button>
                                                    <button className="ghost danger" type="button" onClick={() => cancelSchedule(booking._id)}>
                                                        Hủy
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                        {isMatching && activeBookings.length < 2 && (
                                            <div className="matching-team-card empty">
                                                <span>Đội 2</span>
                                                <strong>Chờ đăng ký</strong>
                                                <em>Còn thiếu 1 đội</em>
                                            </div>
                                        )}
                                    </div>
                                    {isMatching && (
                                        <div className="matching-timeline-actions">
                                            <button
                                                className="ghost"
                                                 type="button"
                                                 disabled={!isPairReady || isPaired || !approvalState.allowed || Boolean(pairingKey)}
                                                 title={!approvalState.allowed ? approvalState.reason : ""}
                                                onClick={() => pairMatchingGroup(group)}
                                            >
                                                Ghép sân
                                            </button>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                        {visibleTimelineGroups.length === 0 && (
                            <div className="timeline-empty">Chưa có lịch thi đấu trong ngày đã chọn.</div>
                        )}
                    </div>
                </div>

                <div className="card">
                    <h2>Danh sách chờ duyệt</h2>
                    <div className="table approvals-table">
                        <div className="table-row table-head">
                            <span>Người yêu cầu</span>
                            <span>Tên sân</span>
                            <span>Mục đích</span>
                            <span>Yêu cầu</span>
                            <span>Thời gian</span>
                            <span>Thao tác</span>
                        </div>
                        {pending.map((item) => {
                            const courtName = getFacilityName(item, facilityMap);
                            const matching = isMatchingBooking(item);
                            const requestType = matching ? "Sân ghép" : getRequestType(item);
                            const approvalState = getBookingApprovalState(item.startTime, item.endTime);
                            return (
                                <div className="table-row" key={item._id}>
                                    <span>{item.requesterName}</span>
                                    <span>{courtName}</span>
                                    <span>{item.purpose}</span>
                                    <span>
                                        <em className={matching ? "matching-request-badge" : "exclusive-request-badge"}>
                                            {requestType}
                                        </em>
                                    </span>
                                    <span>{formatDateRange(item.startTime, item.endTime)}</span>
                                    <span className="action-group">
                                        <button
                                            className="ghost"
                                            disabled={!approvalState.allowed}
                                            title={approvalState.reason}
                                            onClick={() => updateStatus(item._id, "approved")}
                                        >
                                            {approvalState.actionLabel}
                                        </button>
                                        <button className="ghost danger" onClick={() => updateStatus(item._id, "rejected")}>
                                            Từ chối
                                        </button>
                                    </span>
                                </div>
                            );
                        })}
                        {pending.length === 0 && (
                            <div className="table-row empty-row">
                                <span>Không có phiếu chờ duyệt.</span>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </RoleGate>
    );
}
