import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { apiClient } from "../api/client.js";
import PublicFooter from "../components/PublicFooter.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import courtBadmintonImage from "../assets/court-badminton.jpg";
import courtBasketballImage from "../assets/court-basketball.jpg";
import courtFootballImage from "../assets/court-football.jpg";
import courtPickleballImage from "../assets/court-pickleball.jpg";
import courtVolleyballImage from "../assets/court-volleyball.jpg";

const currency = new Intl.NumberFormat("vi-VN");

const imageLabels = {
    "volleyball-indoor": "BC",
    "volleyball-outdoor": "BC",
    badminton: "CL",
    pickleball: "PB",
    basketball: "BR",
    "football-5": "5",
    "football-7": "7",
};

const courtImages = {
    "volleyball-indoor": courtVolleyballImage,
    "volleyball-outdoor": courtVolleyballImage,
    badminton: courtBadmintonImage,
    pickleball: courtPickleballImage,
    basketball: courtBasketballImage,
    "football-5": courtFootballImage,
    "football-7": courtFootballImage,
};

const hourOptions = Array.from({ length: 24 }, (_, hour) => `${String(hour).padStart(2, "0")}:00`);
const timelineHours = Array.from({ length: 17 }, (_, index) => 6 + index);
const timelineViewOptions = [
    { value: "day", label: "Ngày" },
    { value: "week", label: "Tuần" },
    { value: "month", label: "Tháng" },
];
const timelineFilterOptions = [
    { value: "all", label: "Tất cả" },
    { value: "exclusive", label: "Sân nguyên" },
    { value: "matching", label: "Sân ghép" },
    { value: "maintenance", label: "Bảo trì" },
    { value: "football", label: "Sân bóng đá nhân tạo" },
    { value: "pickleball", label: "Sân pickleball" },
    { value: "badminton", label: "Sân cầu lông" },
    { value: "volleyball", label: "Sân bóng chuyền" },
];

const dayNames = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

function formatMoney(value) {
    return `${currency.format(value || 0)} VND`;
}

function formatFacilityAddress(facility) {
    return facility.address || `${facility.zone} - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh`;
}

function formatDisplayDate(value) {
    if (!value) {
        return "";
    }
    const [year, month, day] = value.split("-");
    return `${day}-${month}-${year}`;
}

function getSelectedSlotLabel(value) {
    const labels = {
        "04:00-05:00": "Buổi sáng: 04H00-05H00",
        "06:00-08:00": "Buổi sáng: 06H00-08H00",
        "17:00-19:00": "Buổi chiều: 17H00-19H00",
        "19:00-21:00": "Buổi tối: 19H00-21H00",
    };
    if (labels[value]) {
        return labels[value];
    }
    const [start, end] = getSelectedSlotValue(value).split("-");
    return `${start.replace(":", "H")}-${end.replace(":", "H")}`;
}

function getSelectedSlotValue(value) {
    return value || "04:00-05:00";
}

function parseSlot(value) {
    const [start = "04:00", end = "05:00"] = getSelectedSlotValue(value).split("-");
    return { start: normalizeWholeHour(start), end: normalizeWholeHour(end) };
}

function isWholeHour(value) {
    return /^\d{2}:00$/.test(value);
}

function normalizeWholeHour(value) {
    const [hour = "00"] = String(value || "00:00").split(":");
    return `${String(Number(hour)).padStart(2, "0")}:00`;
}

function getNextWholeHourValue() {
    const next = new Date();
    next.setMinutes(0, 0, 0);
    next.setHours(next.getHours() + 1);
    return `${String(next.getHours()).padStart(2, "0")}:00`;
}

function addHoursToTimeValue(value, hours) {
    const [hour = "0"] = String(value || "00:00").split(":");
    const nextHour = Math.min(23, Math.max(0, Number(hour) + hours));
    return `${String(nextHour).padStart(2, "0")}:00`;
}

function getMinStartTimeForDate(dateValue) {
    return dateValue === getTodayInputValue() ? getNextWholeHourValue() : "00:00";
}

function getStartHourOptions(dateValue) {
    const minStartTime = getMinStartTimeForDate(dateValue);
    return hourOptions.filter((hour) => hour >= minStartTime && hour < "23:00");
}

function getEndHourOptions(startTime) {
    const normalizedStart = normalizeWholeHour(startTime);
    return hourOptions.filter((hour) => hour > normalizedStart);
}

function clampStartTimeForDate(dateValue, startTime) {
    const options = getStartHourOptions(dateValue);
    if (options.length === 0) {
        return "23:00";
    }
    const normalizedStart = normalizeWholeHour(startTime);
    return options.includes(normalizedStart) ? normalizedStart : options[0];
}

function clampEndTimeForStart(startTime, endTime) {
    const options = getEndHourOptions(startTime);
    if (options.length === 0) {
        return "23:00";
    }
    const normalizedEnd = normalizeWholeHour(endTime);
    return options.includes(normalizedEnd) ? normalizedEnd : options[0];
}

function getDefaultDetailSearch(searchDate, searchSlot) {
    const initialDate = searchDate || getTodayInputValue();
    const parsedSlot = parseSlot(searchSlot);
    const startTime = clampStartTimeForDate(initialDate, parsedSlot.start);
    return {
        date: initialDate,
        startTime,
        endTime: clampEndTimeForStart(startTime, parsedSlot.end || addHoursToTimeValue(startTime, 1)),
    };
}

function buildDateTime(dateValue, timeValue) {
    return new Date(`${dateValue}T${timeValue}:00`).toISOString();
}

function buildLocalDateTime(dateValue, timeValue) {
    return new Date(`${dateValue}T${timeValue}:00`);
}

function getTodayInputValue() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function toDateInputValue(dateValue) {
    const year = dateValue.getFullYear();
    const month = String(dateValue.getMonth() + 1).padStart(2, "0");
    const day = String(dateValue.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function addDays(dateValue, count) {
    const next = new Date(dateValue);
    next.setDate(next.getDate() + count);
    return next;
}

function getWeekStart(dateValue) {
    const next = new Date(dateValue);
    const day = next.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    next.setDate(next.getDate() + diff);
    return next;
}

function getTimelineDates(view, dateValue) {
    const baseDate = new Date(`${dateValue}T00:00:00`);
    if (Number.isNaN(baseDate.getTime())) {
        return [getTodayInputValue()];
    }
    if (view === "week") {
        const start = getWeekStart(baseDate);
        return Array.from({ length: 7 }, (_, index) => toDateInputValue(addDays(start, index)));
    }
    if (view === "month") {
        const start = new Date(baseDate.getFullYear(), baseDate.getMonth(), 1);
        const totalDays = new Date(baseDate.getFullYear(), baseDate.getMonth() + 1, 0).getDate();
        return Array.from({ length: totalDays }, (_, index) => toDateInputValue(addDays(start, index)));
    }
    return [dateValue];
}

function formatTimelineDateLabel(value, compact = false) {
    const dateValue = new Date(`${value}T00:00:00`);
    if (Number.isNaN(dateValue.getTime())) {
        return value;
    }
    const label = `${dayNames[dateValue.getDay()]} ${String(dateValue.getDate()).padStart(2, "0")}/${String(
        dateValue.getMonth() + 1
    ).padStart(2, "0")}`;
    return compact ? label.replace(" ", "\n") : label;
}

function getDateKeyFromDateTime(value) {
    const dateValue = new Date(value);
    if (Number.isNaN(dateValue.getTime())) {
        return "";
    }
    return toDateInputValue(dateValue);
}

function isBeforeCurrentDateTime(dateValue, timeValue) {
    return buildLocalDateTime(dateValue, timeValue).getTime() < Date.now();
}

function formatTimeFromDate(value) {
    const dateValue = new Date(value);
    if (Number.isNaN(dateValue.getTime())) {
        return "";
    }
    return `${String(dateValue.getHours()).padStart(2, "0")}:${String(dateValue.getMinutes()).padStart(2, "0")}`;
}

function getBookingFacilityId(booking) {
    if (!booking?.facilityId) {
        return "";
    }
    if (typeof booking.facilityId === "string") {
        return booking.facilityId;
    }
    return booking.facilityId._id || booking.facilityId.toString?.() || "";
}

function isMatchingBooking(booking) {
    const text = normalizeText(`${booking?.requestType || ""} ${booking?.purpose || ""} ${booking?.notes || ""}`);
    return text.includes("san ghep") || text.includes("san cap") || text.includes("giao huu") || text.includes("tim doi");
}

function minutesFromTime(value) {
    const [hour = "0", minute = "0"] = String(value || "00:00").split(":");
    return Number(hour) * 60 + Number(minute);
}

function formatTimeFromMinutes(value) {
    const hour = Math.floor(value / 60);
    const minute = value % 60;
    return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function rangesOverlap(startA, endA, startB, endB) {
    return startA < endB && endA > startB;
}

function matchesTimelineSportFilter(facility, filter) {
    const text = normalizeText(`${facility.name || ""} ${facility.type || ""} ${facility.imageUrl || ""}`);
    if (["all", "exclusive", "matching"].includes(filter)) {
        return true;
    }
    if (filter === "football") {
        return (
            text.includes("bong da nhan tao") ||
            text.includes("bong da") ||
            text.includes("football") ||
            text.includes("san 5") ||
            text.includes("san 7")
        );
    }
    if (filter === "pickleball") {
        return text.includes("pickleball") || text.includes("pickle");
    }
    if (filter === "badminton") {
        return text.includes("cau long") || text.includes("badminton");
    }
    if (filter === "volleyball") {
        return text.includes("bong chuyen") || text.includes("volleyball");
    }
    return true;
}

function CourtImage({ facility }) {
    if (facility.imageUrl?.startsWith("data:image/")) {
        return <img className="court-list-image uploaded" src={facility.imageUrl} alt={facility.name} />;
    }

    const key = facility.imageUrl || "court";
    if (courtImages[key]) {
        return <img className={`court-list-image photo ${key}`} src={courtImages[key]} alt={facility.name} />;
    }

    return (
        <div className={`court-list-image ${key}`}>
            <span>{imageLabels[key] || "Sân"}</span>
        </div>
    );
}

function normalizeText(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase();
}

function isFootballFiveCourt(facility) {
    const normalizedName = normalizeText(facility.name);
    const normalizedType = normalizeText(facility.type);
    const normalizedAddress = normalizeText(facility.address);
    const imageKey = facility.imageUrl?.startsWith("data:image/") ? "" : facility.imageUrl || "";
    const text = `${normalizedName} ${normalizedType} ${normalizedAddress} ${imageKey} ${facility.courtType || ""}`;
    const isFootballCourt = normalizedType.includes("bong da") || text.includes("football");
    const isMergedFootballCourt =
        facility.imageUrl === "football-7" ||
        facility.courtType === "7" ||
        facility.capacity === 14 ||
        /\b(san\s*)?7\b|\b7 nguoi\b/.test(text);

    if (!isFootballCourt || isMergedFootballCourt) {
        return false;
    }

    return (
        facility.imageUrl === "football-5" ||
        facility.courtType === "5" ||
        facility.capacity === 10 ||
        /\b(san\s*)?5\b|\b5 nguoi\b|\b5a\b|\b5b\b|\b5c\b/.test(text) ||
        normalizedType.includes("bong da")
    );
}

function isBadmintonChildCourt(facility) {
    const normalizedName = normalizeText(facility.name);
    const normalizedType = normalizeText(facility.type);
    return (
        facility.courtType === "badminton-child" ||
        facility.imageUrl === "badminton" ||
        (normalizedType.includes("cau long") && normalizedName.includes("cau long"))
    );
}

function isPickleballChildCourt(facility) {
    const normalizedName = normalizeText(facility.name);
    const normalizedType = normalizeText(facility.type);
    return (
        facility.courtType === "pickleball-child" ||
        facility.imageUrl === "pickleball" ||
        (normalizedType.includes("pickleball") && normalizedName.includes("pickleball"))
    );
}

function getFootballFiveOrder(facility) {
    const normalizedName = normalizeText(facility.name);
    const normalizedAddress = normalizeText(facility.address);
    const text = `${normalizedName} ${normalizedAddress}`;
    if (normalizedName.includes("5b")) {
        return 2;
    }
    if (normalizedName.includes("5c")) {
        return 3;
    }
    if (normalizedName.includes("5a") || normalizedName.includes("5 nguoi")) {
        return 1;
    }
    const numberedCourtMatch = text.match(/\bsan\s*(\d+)\b/);
    if (numberedCourtMatch) {
        return Number(numberedCourtMatch[1]);
    }
    return 1;
}

function getNumberedCourtOrder(facility) {
    const normalizedName = normalizeText(facility.name);
    const numberMatch = normalizedName.match(/\d+/);
    return numberMatch ? Number(numberMatch[0]) : 1;
}

const courtGroupConfigs = [
    {
        key: "football-five",
        groupId: "football-five-group",
        name: "Sân bóng đá nhân tạo 5 người",
        imageUrl: "football-5",
        isMatch: isFootballFiveCourt,
        getOrder: getFootballFiveOrder,
    },
    {
        key: "badminton",
        groupId: "badminton-group",
        name: "Sân cầu lông",
        imageUrl: "badminton",
        isMatch: isBadmintonChildCourt,
        getOrder: getNumberedCourtOrder,
    },
    {
        key: "pickleball",
        groupId: "pickleball-group",
        name: "Sân pickleball",
        imageUrl: "pickleball",
        isMatch: isPickleballChildCourt,
        getOrder: getNumberedCourtOrder,
    },
];

function getCourtGroupConfig(facility) {
    return courtGroupConfigs.find((config) => config.isMatch(facility));
}

function getGroupedCourtLabel(facility, index) {
    const config = getCourtGroupConfig(facility);
    const order = config ? config.getOrder(facility) : index + 1;
    return `Sân ${order || index + 1}`;
}

function buildGroupedCourt(config, childFacilities) {
    const sortedChildren = [...childFacilities].sort((a, b) => config.getOrder(a) - config.getOrder(b));
    const baseCourt = sortedChildren[0];
    const uploadedImage = sortedChildren.find((facility) => facility.imageUrl?.startsWith("data:image/"))?.imageUrl;

    return {
        ...baseCourt,
        _id: config.groupId,
        name: config.name,
        imageUrl: uploadedImage || config.imageUrl,
        isGroupedCourt: true,
        childFacilities: sortedChildren,
        pricePerHour: Math.min(...sortedChildren.map((facility) => facility.pricePerHour || 0)),
    };
}

function getFacilityIdValue(value) {
    if (!value) {
        return "";
    }
    if (typeof value === "string") {
        return value;
    }
    return value._id || value.toString?.() || "";
}

function buildTimelineFacilityTree(facilities) {
    const activeFacilities = facilities.filter((facility) => facility.status !== "inactive");
    const facilityMap = activeFacilities.reduce((acc, facility) => {
        acc[facility._id] = facility;
        return acc;
    }, {});
    const childIds = new Set();
    const rows = [];

    activeFacilities.forEach((facility) => {
        const explicitChildren = (facility.childFacilityIds || [])
            .map(getFacilityIdValue)
            .map((id) => facilityMap[id])
            .filter(Boolean);
        if (explicitChildren.length > 0) {
            rows.push({
                facility,
                level: 0,
                relation: "parent",
                childCount: explicitChildren.length,
                source: "explicit",
            });
            explicitChildren.forEach((child) => {
                childIds.add(child._id);
                rows.push({
                    facility: child,
                    level: 1,
                    relation: "child",
                    parentName: facility.name,
                    source: "explicit",
                });
            });
        }
    });

    courtGroupConfigs.forEach((config) => {
        const children = activeFacilities
            .filter((facility) => !getFacilityIdValue(facility.parentFacilityId) && config.isMatch(facility))
            .sort((a, b) => config.getOrder(a) - config.getOrder(b));
        if (children.length < 2) {
            return;
        }
        rows.push({
            facility: buildGroupedCourt(config, children),
            level: 0,
            relation: "parent",
            childCount: children.length,
            source: "inferred",
        });
        children.forEach((child) => {
            childIds.add(child._id);
            rows.push({
                facility: child,
                level: 1,
                relation: "child",
                parentName: config.name,
                source: "inferred",
            });
        });
    });

    activeFacilities.forEach((facility) => {
        if (!childIds.has(facility._id) && !rows.some((row) => row.facility._id === facility._id)) {
            rows.push({ facility, level: 0, relation: "single", source: "single" });
        }
    });

    return rows;
}

export function PublicHeader() {
    const { user, logout } = useAuth();

    return (
        <header className="sportify-header court-header">
            <Link className="sportify-logo" to="/">
                <span className="sportify-mark">⚽</span>
                <span>
                    <strong>TVU Sportify</strong>
                    <em>Quản lý sân thể thao</em>
                </span>
            </Link>
            <nav className="sportify-nav">
                {user?.role === "requester" && <Link to="/tai-khoan/lich-su">Lịch sử</Link>}
                <Link to="/san">Sân</Link>
                <Link to="/tin-tuc">Tin tức</Link>
                <Link to="/ve-chung-toi">Về chúng tôi</Link>
                <Link to="/lien-he">Liên hệ</Link>
            </nav>
            <div className="sportify-actions">
                {user ? (
                    <button className="sportify-login public-logout" type="button" onClick={logout}>
                        Chào! {user.username} · Đăng xuất
                    </button>
                ) : (
                    <Link className="sportify-login" to="/login?type=user">
                        Đăng nhập
                    </Link>
                )}
                <ThemeToggle />
            </div>
        </header>
    );
}

export default function PublicCourtsPage() {
    const navigate = useNavigate();
    const { facilityId } = useParams();
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const { user, isReady } = useAuth();
    const isBookingRoute = location.pathname.endsWith("/dat-san");
    const isDetailRoute = Boolean(facilityId);
    const bookingFormDefault = {
        requesterName: "",
        phone: "",
        email: "",
        purpose: "Tập luyện",
        requestType: "Sân nguyên",
        notes: "",
        promoCode: "",
        paymentMethod: "bank_transfer",
    };
    const [facilities, setFacilities] = useState([]);
    const [selectedType, setSelectedType] = useState("Tất cả");
    const [searchType, setSearchType] = useState("");
    const initialDetailSearch = getDefaultDetailSearch(searchParams.get("date"), searchParams.get("slot"));
    const [date, setDate] = useState(initialDetailSearch.date);
    const [timeSlot, setTimeSlot] = useState(searchParams.get("slot") || "");
    const [detailStartTime, setDetailStartTime] = useState(initialDetailSearch.startTime);
    const [detailEndTime, setDetailEndTime] = useState(initialDetailSearch.endTime);
    const [sort, setSort] = useState("default");
    const [selectedFacility, setSelectedFacility] = useState(null);
    const [selectedSearchDone, setSelectedSearchDone] = useState(false);
    const [selectedSearchMessage, setSelectedSearchMessage] = useState("");
    const [showBookingForm, setShowBookingForm] = useState(false);
    const [bookingForm, setBookingForm] = useState(bookingFormDefault);
    const [bookingMessage, setBookingMessage] = useState("");
    const [bankTransferInfo, setBankTransferInfo] = useState(null);
    const [bankTransferLookupPhone, setBankTransferLookupPhone] = useState("");
    const [bookingSubmitting, setBookingSubmitting] = useState(false);
    const [paymentChecking, setPaymentChecking] = useState(false);
    const [promoApplying, setPromoApplying] = useState(false);
    const [appliedVoucher, setAppliedVoucher] = useState(null);
    const [promoMessage, setPromoMessage] = useState("");
    const [openGroupedCourtKey, setOpenGroupedCourtKey] = useState("");
    const [timelineDate, setTimelineDate] = useState(searchParams.get("date") || getTodayInputValue());
    const [timelineBookings, setTimelineBookings] = useState([]);
    const [timelineLoading, setTimelineLoading] = useState(false);
    const [timelineMessage, setTimelineMessage] = useState("");
    const [timelineView, setTimelineView] = useState("day");
    const [timelineFilter, setTimelineFilter] = useState("all");
    const [timelineSearch, setTimelineSearch] = useState("");
    const [selectedTimelineSlot, setSelectedTimelineSlot] = useState(null);
    const [draggingTimelineBlock, setDraggingTimelineBlock] = useState(null);
    const [friendlyRequest, setFriendlyRequest] = useState({
        teamName: "",
        representative: "",
        phone: "",
        members: "",
        note: "",
        committed: false,
    });
    const [friendlyMessage, setFriendlyMessage] = useState("");

    useEffect(() => {
        apiClient
            .getPublicFacilities()
            .then(setFacilities)
            .catch(() => setFacilities([]));
    }, []);

    const loadTimelineBookings = async (nextDate = timelineDate, nextView = timelineView) => {
        setTimelineLoading(true);
        setTimelineMessage("");
        try {
            const rangeDates = getTimelineDates(nextView, nextDate);
            const query =
                nextView === "day"
                    ? { date: nextDate }
                    : { from: rangeDates[0], to: rangeDates[rangeDates.length - 1] };
            const bookings = await apiClient.getPublicBookingTimeline(query);
            setTimelineBookings(Array.isArray(bookings) ? bookings : []);
        } catch (err) {
            setTimelineBookings([]);
            setTimelineMessage(err.message || "Không tải được lịch sân trong ngày.");
        } finally {
            setTimelineLoading(false);
        }
    };

    useEffect(() => {
        loadTimelineBookings(timelineDate, timelineView);
    }, [timelineDate, timelineView]);

    useEffect(() => {
        if (!facilityId) {
            setSelectedFacility(null);
            return;
        }
        const nextFacility = facilities.find((facility) => facility._id === facilityId);
        if (nextFacility) {
            const queryDate = searchParams.get("date") || getTodayInputValue();
            const querySlot = parseSlot(searchParams.get("slot"));
            const queryStartTime = clampStartTimeForDate(queryDate, querySlot.start);
            const queryRequestType = searchParams.get("requestType");
            const nextRequestType =
                queryRequestType === "matching" || normalizeText(queryRequestType).includes("san ghep")
                    ? "Sân ghép"
                    : queryRequestType === "exclusive" || normalizeText(queryRequestType).includes("san nguyen")
                    ? "Sân nguyên"
                    : "";
            setSelectedFacility(nextFacility);
            setSelectedSearchDone(Boolean(searchParams.get("date")));
            setDate(queryDate);
            setTimeSlot(searchParams.get("slot") || "");
            setDetailStartTime(queryStartTime);
            setDetailEndTime(clampEndTimeForStart(queryStartTime, querySlot.end));
            if (nextRequestType) {
                setBookingForm((prev) => ({ ...prev, requestType: nextRequestType }));
            }
            setSelectedSearchMessage("");
        }
    }, [facilities, facilityId, searchParams]);

    useEffect(() => {
        if (isReady && isBookingRoute && !user) {
            const redirect = `${location.pathname}${location.search}`;
            navigate(`/login?type=user&redirect=${encodeURIComponent(redirect)}`, { replace: true });
        }
    }, [isReady, isBookingRoute, user, location.pathname, location.search, navigate]);

    useEffect(() => {
        if (user && !bookingForm.requesterName) {
            setBookingForm((prev) => ({ ...prev, requesterName: user.username || "" }));
        }
    }, [user, bookingForm.requesterName]);

    const types = useMemo(() => {
        return ["Tất cả", ...Array.from(new Set(facilities.map((facility) => facility.type)))];
    }, [facilities]);

    const filteredFacilities = useMemo(() => {
        const normalizedSearch = searchType.trim().toLowerCase();
        const next = facilities.filter((facility) => {
            const matchesSidebar = selectedType === "Tất cả" || facility.type === selectedType;
            const matchesSearch =
                !normalizedSearch ||
                facility.type.toLowerCase().includes(normalizedSearch) ||
                facility.name.toLowerCase().includes(normalizedSearch);
            return matchesSidebar && matchesSearch;
        });

        if (sort === "price-asc") {
            return [...next].sort((a, b) => (a.pricePerHour || 0) - (b.pricePerHour || 0));
        }
        if (sort === "price-desc") {
            return [...next].sort((a, b) => (b.pricePerHour || 0) - (a.pricePerHour || 0));
        }
        return next;
    }, [facilities, searchType, selectedType, sort]);

    const visibleFacilities = useMemo(() => {
        const groupedChildrenByKey = {};

        filteredFacilities.forEach((facility) => {
            const config = getCourtGroupConfig(facility);
            if (!config) {
                return;
            }
            groupedChildrenByKey[config.key] = [...(groupedChildrenByKey[config.key] || []), facility];
        });

        const groupedCourtsByKey = courtGroupConfigs.reduce((acc, config) => {
            const childFacilities = groupedChildrenByKey[config.key] || [];
            if (childFacilities.length > 0) {
                acc[config.key] = buildGroupedCourt(config, childFacilities);
            }
            return acc;
        }, {});

        const result = [];
        const insertedGroups = new Set();

        filteredFacilities.forEach((facility) => {
            const config = getCourtGroupConfig(facility);
            if (config) {
                if (!insertedGroups.has(config.key)) {
                    result.push(groupedCourtsByKey[config.key]);
                    insertedGroups.add(config.key);
                }
                return;
            }
            result.push(facility);
        });

        return result;
    }, [filteredFacilities]);

    const timelineDates = useMemo(() => getTimelineDates(timelineView, timelineDate), [timelineDate, timelineView]);
    const timelineColumns = timelineView === "day" ? timelineHours : timelineDates;
    const canDragTimeline = ["admin", "manager"].includes(user?.role);

    const timelineRows = useMemo(() => {
        const normalizedSearch = normalizeText(timelineSearch);
        const bookingsByFacility = timelineBookings.reduce((acc, booking) => {
            if (booking.eventType === "maintenance") {
                const affectedIds =
                    booking.affectedFacilityIds?.length > 0
                        ? booking.affectedFacilityIds
                        : [getBookingFacilityId(booking)];
                affectedIds.filter(Boolean).forEach((key) => {
                    acc[key] = [...(acc[key] || []), booking];
                });
                return acc;
            }
            if (!["pending", "approved"].includes(booking.status)) {
                return acc;
            }
            const key = getBookingFacilityId(booking);
            if (!key) {
                return acc;
            }
            acc[key] = [...(acc[key] || []), booking];
            return acc;
        }, {});

        return buildTimelineFacilityTree(facilities)
            .filter((row) => matchesTimelineSportFilter(row.facility, timelineFilter))
            .map((row) => {
                const facilityBookings = bookingsByFacility[row.facility._id] || [];
                const blocksByKey = facilityBookings.reduce((acc, booking) => {
                    const start = formatTimeFromDate(booking.startTime);
                    const end = formatTimeFromDate(booking.endTime);
                    if (!start || !end) {
                        return acc;
                    }
                    const status =
                        booking.eventType === "maintenance"
                            ? "maintenance"
                            : isMatchingBooking(booking)
                                ? "matching"
                                : "exclusive";
                    const bookingDate = getDateKeyFromDateTime(booking.startTime);
                    if (!timelineDates.includes(bookingDate)) {
                        return acc;
                    }
                    const bookingFacilityId = getBookingFacilityId(booking);
                    const key = `${row.facility._id}-${bookingDate}-${start}-${end}-${status}`;
                    if (!acc[key]) {
                        acc[key] = {
                            id: key,
                            courtId: bookingFacilityId,
                            displayCourtId: row.facility._id,
                            courtName: booking.eventType === "maintenance" ? row.facility.name : booking.courtName || row.facility.name,
                            courtType: row.facility.type,
                            date: bookingDate,
                            startTime: start,
                            endTime: end,
                            status,
                            bookingStatus: booking.status,
                            maintenanceTitle: booking.title || "",
                            bookings: [],
                        };
                    }
                    acc[key].bookings.push(booking);
                    return acc;
                }, {});
                const blocks = Object.values(blocksByKey);

                return { ...row, blocks };
            })
            .map((row) => {
                const filteredBlocks = row.blocks.filter((block) => {
                    const statusMatches =
                        !["exclusive", "matching", "maintenance"].includes(timelineFilter)
                            ? true
                            : block.status === timelineFilter;
                    const searchMatches =
                        !normalizedSearch ||
                        normalizeText(
                            `${block.courtName} ${block.courtType} ${block.maintenanceTitle} ${block.bookings
                                .map((booking) => `${booking.requesterName || ""} ${booking.requestType || ""} ${booking.purpose || ""} ${booking.title || ""}`)
                                .join(" ")} ${row.facility.name}`
                        ).includes(normalizedSearch);
                    return statusMatches && searchMatches;
                });
                return { ...row, blocks: filteredBlocks };
            })
            .filter((row) => {
                if (["exclusive", "matching", "maintenance"].includes(timelineFilter) || normalizedSearch) {
                    return row.blocks.length > 0;
                }
                return true;
            });
    }, [facilities, timelineBookings, timelineDates, timelineFilter, timelineSearch]);

    const relatedFacilities = useMemo(() => {
        if (!selectedFacility) {
            return [];
        }
        return facilities
            .filter((facility) => facility._id !== selectedFacility._id && facility.type === selectedFacility.type)
            .slice(0, 2);
    }, [facilities, selectedFacility]);

    const handleSubmit = (event) => {
        event.preventDefault();
        if (searchType && types.includes(searchType)) {
            setSelectedType(searchType);
        }
    };

    const handleSelectFacility = (facility) => {
        navigate(`/san/${facility._id}`);
    };

    const handleSelectedDateSearch = async (event) => {
        event.preventDefault();
        if (!date) {
            setSelectedSearchDone(false);
            setSelectedSearchMessage("Vui lòng chọn ngày nhận sân.");
            return;
        }
        if (!isWholeHour(detailStartTime) || !isWholeHour(detailEndTime)) {
            setSelectedSearchDone(false);
            setSelectedSearchMessage("Vui lòng chọn giờ chẵn, phút phải là 00.");
            return;
        }
        if (detailEndTime <= detailStartTime) {
            setSelectedSearchDone(false);
            setSelectedSearchMessage("Giờ kết thúc phải sau giờ bắt đầu.");
            return;
        }
        if (isBeforeCurrentDateTime(date, detailStartTime)) {
            setSelectedSearchDone(false);
            setSelectedSearchMessage("Ngày giờ đặt sân phải bằng hoặc trễ hơn thời điểm hiện tại.");
            return;
        }
        const nextSlot = `${detailStartTime}-${detailEndTime}`;
        try {
            const availability = await apiClient.checkBookingAvailability({
                facilityId: selectedFacility._id,
                startTime: buildDateTime(date, detailStartTime),
                endTime: buildDateTime(date, detailEndTime),
            });
            if (!availability.available) {
                setSelectedSearchDone(false);
                setSelectedSearchMessage(availability.message || "Sân không khả dụng trong khung giờ này.");
                return;
            }
            if (availability.requestType === "Sân ghép") {
                setBookingForm((prev) => ({ ...prev, requestType: "Sân ghép" }));
            }
            setSelectedSearchMessage(availability.requestType === "Sân ghép" ? availability.message : "");
            setTimeSlot(nextSlot);
            setSelectedSearchDone(true);
            setShowBookingForm(false);
            const requestTypeQuery = availability.requestType === "Sân ghép" ? "&requestType=matching" : "";
            navigate(
                `/san/${selectedFacility._id}?date=${encodeURIComponent(date)}&slot=${encodeURIComponent(nextSlot)}${requestTypeQuery}`
            );
        } catch (err) {
            setSelectedSearchDone(false);
            setSelectedSearchMessage(err.message);
            return;
        }
    };

    const courtPrice = selectedFacility?.pricePerHour || 0;
    const isMatchingCourtBooking = bookingForm.requestType === "Sân ghép";
    const bookingPrice = isMatchingCourtBooking ? Math.round(courtPrice / 2) : courtPrice;
    const isEventBooking = bookingForm.purpose === "Sự kiện";
    const surcharge = isEventBooking ? Math.round(bookingPrice * 0.3) : 0;
    const subtotalPrice = bookingPrice + surcharge;
    const discountAmount = appliedVoucher
        ? Math.min(subtotalPrice, Math.round((subtotalPrice * Number(appliedVoucher.discountPercent || 0)) / 100))
        : 0;
    const totalPrice = Math.max(0, subtotalPrice - discountAmount);
    const selectedSlotValue = getSelectedSlotValue(timeSlot);
    const [selectedStartTime, selectedEndTime] = selectedSlotValue.split("-");

    const handlePromoCodeChange = (event) => {
        const nextCode = event.target.value.toUpperCase();
        setBookingForm((prev) => ({ ...prev, promoCode: nextCode }));
        setAppliedVoucher(null);
        setPromoMessage("");
    };

    const getPaymentMethodLabel = (method) => {
        if (method === "bank_transfer") return "Chuyển khoản ngân hàng";
        return "Thanh toán trực tiếp";
    };

    const getVietQrUrl = (paymentInfo) => {
        if (!paymentInfo?.bankCode || !paymentInfo?.accountNumber || !paymentInfo?.paymentAmount) {
            return "";
        }
        const params = new URLSearchParams({
            amount: String(paymentInfo.paymentAmount),
            addInfo: paymentInfo.transferContent || paymentInfo.paymentCode,
            accountName: paymentInfo.accountName || "",
        });
        return `https://img.vietqr.io/image/${paymentInfo.bankCode}-${paymentInfo.accountNumber}-compact2.png?${params.toString()}`;
    };

    const handleApplyVoucher = async () => {
        const code = bookingForm.promoCode.trim().toUpperCase();
        setPromoMessage("");
        setAppliedVoucher(null);
        if (!code) {
            setPromoMessage("Vui lòng nhập mã giảm giá.");
            return;
        }

        setPromoApplying(true);
        try {
            const voucher = await apiClient.validateVoucher(code, { date });
            setAppliedVoucher(voucher);
            setBookingForm((prev) => ({ ...prev, promoCode: voucher.code || code }));
            setPromoMessage(`Đã áp dụng mã ${voucher.code} giảm ${voucher.discountPercent}%.`);
        } catch (err) {
            setPromoMessage(err.message || "Mã giảm giá không khả dụng.");
        } finally {
            setPromoApplying(false);
        }
    };

    const handleCheckBankTransferPayment = async () => {
        if (!bankTransferInfo?.bookingId) {
            return;
        }
        setPaymentChecking(true);
        setBookingMessage("");
        try {
            const result = await apiClient.checkPublicBookingPayment(bankTransferInfo.bookingId, {
                phone: bankTransferLookupPhone,
            });
            setBankTransferInfo(result.payment || bankTransferInfo);
            setBookingMessage(result.message || "Đã cập nhật trạng thái thanh toán.");
        } catch (err) {
            setBookingMessage(err.message || "Không kiểm tra được trạng thái thanh toán.");
        } finally {
            setPaymentChecking(false);
        }
    };

    const handleShowBookingForm = () => {
        setBookingMessage("");
        const nextUrl = `/san/${selectedFacility._id}/dat-san?date=${encodeURIComponent(date)}&slot=${encodeURIComponent(selectedSlotValue)}`;
        if (!user) {
            navigate(`/login?type=user&redirect=${encodeURIComponent(nextUrl)}`);
            return;
        }
        navigate(nextUrl);
    };

    const handleBookingSubmit = async (event) => {
        event.preventDefault();
        if (!selectedFacility || !date) {
            setBookingMessage("Vui lòng chọn sân và ngày nhận sân.");
            return;
        }

        if (isBeforeCurrentDateTime(date, selectedStartTime)) {
            setBookingMessage("Ngày giờ đặt sân phải bằng hoặc trễ hơn thời điểm hiện tại.");
            return;
        }

        if (bookingForm.promoCode.trim() && !appliedVoucher) {
            setBookingMessage("Vui lòng bấm Áp dụng để kiểm tra mã giảm giá trước khi gửi phiếu.");
            return;
        }

        setBookingSubmitting(true);
        setBookingMessage("");
        setBankTransferInfo(null);
        setBankTransferLookupPhone("");
        try {
            const bookingPayload = {
                facilityId: selectedFacility._id,
                requesterName: bookingForm.requesterName || user?.username || "",
                purpose: bookingForm.purpose,
                courtName: selectedFacility.name,
                requestType: bookingForm.requestType,
                phone: bookingForm.phone,
                email: bookingForm.email,
                paymentMethod: bookingForm.paymentMethod,
                promoCode: appliedVoucher?.code || "",
                startTime: buildDateTime(date, selectedStartTime),
                endTime: buildDateTime(date, selectedEndTime),
                notes: [
                    `Tên sân: ${selectedFacility.name}`,
                    `Số điện thoại: ${bookingForm.phone}`,
                    `Email: ${bookingForm.email}`,
                    `Yêu cầu: ${bookingForm.requestType}`,
                    isMatchingCourtBooking
                        ? "Quy tắc đặt sân: Sân ghép - người đặt thanh toán 50% tiền sân, chờ quản lý ghép với 1 đội khác cùng khung giờ."
                        : "Quy tắc đặt sân: Sân nguyên - người đặt bao sân và chịu toàn bộ tiền sân.",
                    `Khung giờ: ${getSelectedSlotLabel(timeSlot)}`,
                    `Thanh toán: ${getPaymentMethodLabel(bookingForm.paymentMethod)}`,
                    bookingForm.paymentMethod === "bank_transfer"
                        ? `Số tiền chuyển khoản: ${formatMoney(totalPrice)}`
                        : `Số tiền thanh toán tại sân: ${formatMoney(totalPrice)}`,
                    appliedVoucher ? `Mã giảm giá: ${appliedVoucher.code} (${appliedVoucher.discountPercent}%)` : "",
                    isMatchingCourtBooking ? `Giá sân gốc: ${formatMoney(courtPrice)}` : "",
                    isEventBooking ? `Phụ thu sự kiện: ${formatMoney(surcharge)}` : "",
                    `Tạm tính: ${formatMoney(subtotalPrice)}`,
                    `Giảm giá: ${formatMoney(discountAmount)}`,
                    `Thành tiền: ${formatMoney(totalPrice)}`,
                    bookingForm.notes ? `Ghi chú: ${bookingForm.notes}` : "",
                ]
                    .filter(Boolean)
                    .join("\n"),
            };
            const booking = await apiClient.createBooking(bookingPayload);
            if (bookingForm.paymentMethod === "bank_transfer" && booking?._id) {
                const paymentInfo = await apiClient.getPublicBookingPayment(booking._id, { phone: bookingForm.phone });
                setBankTransferInfo(paymentInfo);
                setBankTransferLookupPhone(bookingForm.phone);
                setBookingMessage("Đã gửi phiếu đặt sân. Vui lòng chuyển khoản toàn bộ số tiền theo thông tin bên dưới.");
            } else {
                setBookingMessage(
                    "Đã gửi phiếu đặt sân. Bạn sẽ thanh toán toàn bộ chi phí trực tiếp tại sân sau khi lịch được duyệt."
                );
            }
            setBookingForm(bookingFormDefault);
            setAppliedVoucher(null);
            setPromoMessage("");
            loadTimelineBookings(timelineDate);
        } catch (err) {
            setBookingMessage(err.message);
        } finally {
            setBookingSubmitting(false);
        }
    };

    const handleTimelineAvailableClick = (slot) => {
        const nextSlot = `${slot.startTime}-${slot.endTime}`;
        const nextUrl = `/san/${slot.courtId}/dat-san?date=${encodeURIComponent(slot.date)}&slot=${encodeURIComponent(nextSlot)}`;
        if (!user) {
            navigate(`/login?type=user&redirect=${encodeURIComponent(nextUrl)}`);
            return;
        }
        navigate(nextUrl);
    };

    const handleJoinMatchingSlot = (slot) => {
        const nextSlot = `${slot.startTime}-${slot.endTime}`;
        const nextUrl = `/san/${slot.courtId}/dat-san?date=${encodeURIComponent(slot.date)}&slot=${encodeURIComponent(
            nextSlot
        )}&requestType=matching`;
        if (!user) {
            navigate(`/login?type=user&redirect=${encodeURIComponent(nextUrl)}`);
            return;
        }
        setSelectedTimelineSlot(null);
        navigate(nextUrl);
    };

    const handleTimelineDrop = async (targetFacility, targetDate, targetHour) => {
        if (!canDragTimeline || !draggingTimelineBlock || targetFacility.isGroupedCourt) {
            setDraggingTimelineBlock(null);
            return;
        }
        const durationMinutes = Math.max(
            60,
            minutesFromTime(draggingTimelineBlock.endTime) - minutesFromTime(draggingTimelineBlock.startTime)
        );
        const nextStartTime =
            timelineView === "day"
                ? `${String(targetHour).padStart(2, "0")}:00`
                : draggingTimelineBlock.startTime;
        const nextEndTime = formatTimeFromMinutes(minutesFromTime(nextStartTime) + durationMinutes);
        if (minutesFromTime(nextEndTime) > 24 * 60) {
            setTimelineMessage("Không thể kéo lịch vượt quá cuối ngày.");
            setDraggingTimelineBlock(null);
            return;
        }

        setTimelineMessage("");
        try {
            await Promise.all(
                draggingTimelineBlock.bookings.map((booking) =>
                    apiClient.updateBooking(booking._id, {
                        facilityId: targetFacility._id,
                        courtName: targetFacility.name,
                        startTime: buildDateTime(targetDate, nextStartTime),
                        endTime: buildDateTime(targetDate, nextEndTime),
                    })
                )
            );
            setTimelineMessage("Đã cập nhật lịch sau khi kéo thả.");
            await loadTimelineBookings(timelineDate, timelineView);
        } catch (err) {
            setTimelineMessage(err.message || "Không cập nhật được lịch kéo thả.");
        } finally {
            setDraggingTimelineBlock(null);
        }
    };

    const handleFriendlySubmit = (event) => {
        event.preventDefault();
        if (!friendlyRequest.committed) {
            setFriendlyMessage("Vui lòng xác nhận cam kết tham gia đúng giờ.");
            return;
        }
        setFriendlyMessage("Yêu cầu giao hữu đã được gửi thành công. Trạng thái: Chờ xác nhận.");
        setFriendlyRequest({
            teamName: "",
            representative: "",
            phone: "",
            members: "",
            note: "",
            committed: false,
        });
    };

    return (
        <div className="sportify-public court-page">
            <PublicHeader />

            <section className="court-hero">
                <div className="court-hero-art">
                    <div className="court-hero-ball">⚽</div>
                </div>
                <div className="court-hero-overlay">
                    <span>
                        Trang chủ › Sân{isDetailRoute ? " › Chi tiết sân" : ""}{isBookingRoute ? " › Thanh toán" : ""}
                    </span>
                    <h1>{isBookingRoute ? "Thanh toán" : isDetailRoute ? "Chi tiết sân" : "Đặt sân"}</h1>
                    <p>Sân chất lượng cho tập luyện, thi đấu và giao hữu</p>
                </div>
            </section>

            <main className="court-page-main">
                {!isDetailRoute && (
                    <>
                        <section className="daily-court-timeline">
                            <div className="timeline-card-head">
                                <div>
                                    <h2>
                                        Lịch sân theo{" "}
                                        {timelineViewOptions.find((option) => option.value === timelineView)?.label.toLowerCase()}
                                    </h2>
                                    <p>
                                        {timelineView === "day"
                                            ? formatDisplayDate(timelineDate)
                                            : `${formatDisplayDate(timelineDates[0])} - ${formatDisplayDate(
                                                timelineDates[timelineDates.length - 1]
                                            )}`}
                                    </p>
                                </div>
                                <div className="timeline-card-actions">
                                    <div className="timeline-view-tabs" aria-label="Chọn kiểu xem lịch">
                                        {timelineViewOptions.map((option) => (
                                            <button
                                                key={option.value}
                                                className={timelineView === option.value ? "active" : ""}
                                                type="button"
                                                onClick={() => setTimelineView(option.value)}
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                    <input
                                        type="date"
                                        min={getTodayInputValue()}
                                        value={timelineDate}
                                        onChange={(event) => setTimelineDate(event.target.value)}
                                    />
                                    <button type="button" onClick={() => setTimelineDate(getTodayInputValue())}>
                                        Hôm nay
                                    </button>
                                    <button type="button" onClick={() => loadTimelineBookings(timelineDate, timelineView)}>
                                        Làm mới
                                    </button>
                                </div>
                            </div>

                            <div className="timeline-legend">
                                <span><i className="exclusive" />Sân nguyên</span>
                                <span><i className="matching" />Sân ghép</span>
                                <span><i className="maintenance" />Bảo trì - không thể đặt</span>
                                <span>
                                    <b className="timeline-legend-status complete" aria-hidden="true">✓</b>
                                    Đã đủ đội hoặc sân nguyên
                                </span>
                                <span>
                                    <b className="timeline-legend-status incomplete" aria-hidden="true">×</b>
                                    Sân ghép còn thiếu đội
                                </span>
                                {canDragTimeline && <p>Kéo block lịch sang ô khác để đổi sân hoặc đổi ngày/giờ.</p>}
                            </div>

                            <div className="timeline-controls">
                                <div className="timeline-filter-buttons">
                                    {timelineFilterOptions.map((option) => (
                                        <button
                                            key={option.value}
                                            className={timelineFilter === option.value ? "active" : ""}
                                            type="button"
                                            onClick={() => setTimelineFilter(option.value)}
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                                <select
                                    className="timeline-filter-select"
                                    value={timelineFilter}
                                    onChange={(event) => setTimelineFilter(event.target.value)}
                                >
                                    {timelineFilterOptions.map((option) => (
                                        <option key={option.value} value={option.value}>{option.label}</option>
                                    ))}
                                </select>
                                <input
                                    value={timelineSearch}
                                    onChange={(event) => setTimelineSearch(event.target.value)}
                                    placeholder="Tìm sân, đội hoặc loại sân..."
                                />
                            </div>

                            {timelineMessage && <div className="notice">{timelineMessage}</div>}
                            <div className="timeline-scroll" aria-busy={timelineLoading}>
                                <div
                                    className={`timeline-grid timeline-grid-${timelineView}`}
                                    style={{
                                        "--timeline-grid-template": `210px repeat(${timelineColumns.length}, ${
                                            timelineView === "day" ? "88px" : "110px"
                                        })`,
                                        "--timeline-min-width": `${210 + timelineColumns.length * (timelineView === "day" ? 88 : 110)}px`,
                                    }}
                                >
                                    <div className="timeline-header-row">
                                        <div className="timeline-court-head">Tên sân</div>
                                        {timelineColumns.map((column) => (
                                            <div className="timeline-hour" key={column}>
                                                {timelineView === "day"
                                                    ? `${String(column).padStart(2, "0")}:00`
                                                    : formatTimelineDateLabel(column)}
                                            </div>
                                        ))}
                                    </div>
                                    {timelineRows.length === 0 ? (
                                        <div className="timeline-empty">
                                            {timelineLoading ? "Đang tải lịch sân..." : "Không có lịch đã duyệt phù hợp."}
                                        </div>
                                    ) : (
                                        timelineRows.map(({ facility, blocks, level, relation, childCount, parentName }) => (
                                            <div
                                                className={`timeline-row-grid timeline-row-${relation}`}
                                                key={`${relation}-${facility._id}`}
                                            >
                                                <div className="timeline-court-name" style={{ paddingLeft: `${14 + level * 22}px` }}>
                                                    <strong>{facility.name}</strong>
                                                    <span>{facility.type}</span>
                                                    {relation === "parent" && <em>{childCount} sân con</em>}
                                                    {relation === "child" && <em>Thuộc {parentName}</em>}
                                                </div>
                                                {timelineColumns.map((column) => (
                                                    <div
                                                        className={`timeline-cell ${draggingTimelineBlock ? "drop-ready" : ""}`}
                                                        key={`${facility._id}-${column}`}
                                                        onDragOver={(event) => {
                                                            if (canDragTimeline && !facility.isGroupedCourt) {
                                                                event.preventDefault();
                                                            }
                                                        }}
                                                        onDrop={() =>
                                                            handleTimelineDrop(
                                                                facility,
                                                                timelineView === "day" ? timelineDate : column,
                                                                timelineView === "day" ? column : null
                                                            )
                                                        }
                                                    />
                                                ))}
                                                {blocks.map((block) => {
                                                    const startMinute = minutesFromTime(block.startTime);
                                                    const endMinute = minutesFromTime(block.endTime);
                                                    const startColumn =
                                                        timelineView === "day"
                                                            ? Math.max(0, Math.floor((startMinute - 360) / 60))
                                                            : Math.max(0, timelineDates.indexOf(block.date));
                                                    const span =
                                                        timelineView === "day"
                                                            ? Math.max(1, Math.ceil((endMinute - startMinute) / 60))
                                                            : 1;
                                                    const isMaintenanceBlock = block.status === "maintenance";
                                                    const isCompleteBlock =
                                                        isMaintenanceBlock ||
                                                        block.status === "exclusive" ||
                                                        block.bookings.length >= 2;
                                                    const blockStatusLabel =
                                                        isMaintenanceBlock
                                                            ? block.bookingStatus === "in_progress"
                                                                ? "Đang bảo trì"
                                                                : "Sắp bảo trì"
                                                            : block.status === "matching"
                                                            ? isCompleteBlock
                                                                ? "Đã đủ đội"
                                                                : "Tìm đội ghép"
                                                            : "Đã đặt sân";
                                                    const blockAriaLabel = isMaintenanceBlock
                                                        ? `Sân đang bảo trì từ ${block.startTime} đến ${block.endTime}. Không thể đặt sân.`
                                                        : `${block.status === "matching" ? "Sân ghép" : "Sân nguyên"} ${
                                                            block.startTime
                                                        } - ${block.endTime}. ${
                                                            isCompleteBlock ? "Đã đủ đội hoặc sân nguyên" : "Đang tìm kiếm đối thủ"
                                                        }`;
                                                    return (
                                                        <button
                                                            key={block.id}
                                                            className={`timeline-slot ${block.status} ${block.bookingStatus}`}
                                                            type="button"
                                                            aria-label={blockAriaLabel}
                                                            draggable={canDragTimeline && !facility.isGroupedCourt && !isMaintenanceBlock}
                                                            title={
                                                                isMaintenanceBlock
                                                                    ? `${block.maintenanceTitle || "Bảo trì sân"} • Không thể đặt trong khung giờ này`
                                                                    : canDragTimeline
                                                                    ? "Kéo để đổi lịch hoặc bấm để xem chi tiết"
                                                                    : block.status === "exclusive"
                                                                        ? "Bấm để xem thông tin lịch đã đặt"
                                                                        : "Bấm để xem thông tin các đội sân ghép"
                                                            }
                                                            style={{
                                                                gridColumn: `${startColumn + 2} / span ${span}`,
                                                                gridRow: "1",
                                                            }}
                                                            onDragStart={() => {
                                                                if (!isMaintenanceBlock) {
                                                                    setDraggingTimelineBlock(block);
                                                                }
                                                            }}
                                                            onDragEnd={() => setDraggingTimelineBlock(null)}
                                                            onClick={() => setSelectedTimelineSlot(block)}
                                                        >
                                                            <b
                                                                className={`timeline-slot-status ${
                                                                    isCompleteBlock ? "complete" : "incomplete"
                                                                }`}
                                                                aria-label={
                                                                    isCompleteBlock
                                                                        ? "Đã đủ đội hoặc sân nguyên"
                                                                        : "Sân ghép còn thiếu 1 đội"
                                                                }
                                                            >
                                                                {isMaintenanceBlock ? "!" : isCompleteBlock ? "✓" : "×"}
                                                            </b>
                                                            <small className="timeline-slot-label">{blockStatusLabel}</small>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </section>

                        <form className="court-search" onSubmit={handleSubmit}>
                            <h2>Tìm kiếm sân nguyên</h2>
                            <div className="court-search-row">
                                <input
                                    type="date"
                                    min={getTodayInputValue()}
                                    value={date}
                                    onChange={(event) => setDate(event.target.value)}
                                />
                                <select value={searchType} onChange={(event) => setSearchType(event.target.value)}>
                                    <option value="">Chọn loại sân</option>
                                    {types.filter((type) => type !== "Tất cả").map((type) => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                                <select value={timeSlot} onChange={(event) => setTimeSlot(event.target.value)}>
                                    <option value="">Chọn khung giờ</option>
                                    <option value="04:00-05:00">Buổi sáng: 04H00-05H00</option>
                                    <option value="06:00-08:00">Buổi sáng: 06H00-08H00</option>
                                    <option value="17:00-19:00">Buổi chiều: 17H00-19H00</option>
                                    <option value="19:00-21:00">Buổi tối: 19H00-21H00</option>
                                </select>
                                <button type="submit">Tìm kiếm</button>
                            </div>
                            {(date || timeSlot) && (
                                <p className="search-note">Đang lọc theo thông tin bạn chọn. Việc kiểm tra trùng lịch sẽ được xử lý khi gửi phiếu đặt sân.</p>
                            )}
                        </form>
                    </>
                )}

                {selectedFacility && !isBookingRoute && (
                    <section className="selected-court-detail" id="selected-court">
                        <div className="selected-court-main">
                            <CourtImage facility={selectedFacility} />
                            <article className="selected-court-panel">
                                <h2>{selectedFacility.name}</h2>
                                <p className="court-address">Vị trí: {formatFacilityAddress(selectedFacility)}</p>
                                <p className="selected-court-price">
                                    {formatMoney(selectedFacility.pricePerHour)} <span>/ Giờ</span>
                                </p>
                                <form className="selected-court-search" onSubmit={handleSelectedDateSearch}>
                                    <label>
                                        Chọn ngày nhận sân
                                        <input
                                            type="date"
                                            min={getTodayInputValue()}
                                            value={date}
                                            onChange={(event) => {
                                                const nextDate = event.target.value || getTodayInputValue();
                                                const nextStartTime = clampStartTimeForDate(nextDate, detailStartTime);
                                                const nextEndTime = clampEndTimeForStart(nextStartTime, detailEndTime);
                                                setDate(nextDate);
                                                setDetailStartTime(nextStartTime);
                                                setDetailEndTime(nextEndTime);
                                                setSelectedSearchDone(false);
                                                setSelectedSearchMessage("");
                                            }}
                                        />
                                    </label>
                                    <label>
                                        Giờ bắt đầu
                                        <select
                                            value={detailStartTime}
                                            onChange={(event) => {
                                                const nextStartTime = clampStartTimeForDate(date, event.target.value);
                                                setDetailStartTime(nextStartTime);
                                                setDetailEndTime((prev) => clampEndTimeForStart(nextStartTime, prev));
                                                setSelectedSearchDone(false);
                                                setSelectedSearchMessage("");
                                            }}
                                        >
                                            {getStartHourOptions(date).map((hour) => (
                                                <option key={hour} value={hour}>
                                                    {hour.replace(":00", "H00")}
                                                </option>
                                            ))}
                                        </select>
                                    </label>
                                    <label>
                                        Giờ kết thúc
                                        <select
                                            value={detailEndTime}
                                            onChange={(event) => {
                                                setDetailEndTime(clampEndTimeForStart(detailStartTime, event.target.value));
                                                setSelectedSearchDone(false);
                                                setSelectedSearchMessage("");
                                            }}
                                        >
                                            {getEndHourOptions(detailStartTime).map((hour) => (
                                                <option key={hour} value={hour}>
                                                    {hour.replace(":00", "H00")}
                                                </option>
                                            ))}
                                        </select>
                                    </label>
                                    <button type="submit">Tìm kiếm</button>
                                </form>
                                {selectedSearchMessage && (
                                    <p className="selected-search-message">{selectedSearchMessage}</p>
                                )}
                                {selectedSearchDone && (
                                    <div className="selected-availability">
                                        <p>
                                            Các giờ trống bạn có thể đặt của ngày{" "}
                                            <strong>{formatDisplayDate(date)}</strong>
                                        </p>
                                        <button className="available-slot" type="button">
                                            {getSelectedSlotLabel(timeSlot)}
                                        </button>
                                        <button
                                            className="selected-book-button"
                                            type="button"
                                            onClick={handleShowBookingForm}
                                        >
                                            Đặt sân ngay
                                        </button>
                                    </div>
                                )}
                            </article>
                        </div>

                        <div className="selected-court-extra">
                            <article>
                                <h3>Mô tả chi tiết:</h3>
                                <p>
                                    TVU Sportify cung cấp {selectedFacility.name.toLowerCase()} với khu vực phù hợp cho
                                    tập luyện, thi đấu và giao hữu. Sân được quản lý theo trạng thái hoạt động, lịch bảo
                                    trì và thông tin đặt sân trên hệ thống.
                                </p>
                                <h3>Đặc điểm sân:</h3>
                                <ul className="selected-court-features">
                                    <li>
                                        <strong>Loại sân:</strong> {selectedFacility.type}
                                    </li>
                                    <li>
                                        <strong>Sức chứa:</strong> {selectedFacility.capacity || "Đang cập nhật"} người
                                    </li>
                                    <li>
                                        <strong>Khu vực:</strong> {selectedFacility.zone}
                                    </li>
                                </ul>
                            </article>
                            <article>
                                <h3>Các sân liên quan đến môn {selectedFacility.type}</h3>
                                <div className="related-court-list">
                                    {relatedFacilities.length === 0 ? (
                                        <p>Chưa có sân liên quan.</p>
                                    ) : (
                                        relatedFacilities.map((facility) => (
                                            <button
                                                className="related-court-item"
                                                key={facility._id}
                                                type="button"
                                                onClick={() => handleSelectFacility(facility)}
                                            >
                                                <CourtImage facility={facility} />
                                                <span>
                                                    <strong>{facility.name}</strong>
                                                    <em>{formatMoney(facility.pricePerHour)} / Giờ</em>
                                                </span>
                                            </button>
                                        ))
                                    )}
                                </div>
                            </article>
                        </div>
                    </section>
                )}

                {isBookingRoute && selectedFacility && (
                    <section className="booking-checkout" id="booking-form">
                        <div className="checkout-title">
                            <span>Trang chủ › Sân › Chi tiết sân › Thanh toán</span>
                            <h2>Phiếu đặt sân thể thao</h2>
                        </div>
                        <div className="checkout-grid">
                            <form className="booking-info-card" onSubmit={handleBookingSubmit}>
                                <label>
                                    Tên khách hàng
                                    <input
                                        value={bookingForm.requesterName}
                                        onChange={(event) =>
                                            setBookingForm((prev) => ({ ...prev, requesterName: event.target.value }))
                                        }
                                        required
                                    />
                                </label>
                                <label>
                                    Số điện thoại
                                    <input
                                        value={bookingForm.phone}
                                        onChange={(event) =>
                                            setBookingForm((prev) => ({ ...prev, phone: event.target.value }))
                                        }
                                        required
                                    />
                                </label>
                                <label>
                                    Email
                                    <input
                                        type="email"
                                        value={bookingForm.email}
                                        onChange={(event) =>
                                            setBookingForm((prev) => ({ ...prev, email: event.target.value }))
                                        }
                                        required
                                    />
                                </label>
                                <div className="booking-choice-row">
                                    <label>
                                        Mục đích
                                        <select
                                            value={bookingForm.purpose}
                                            onChange={(event) =>
                                                setBookingForm((prev) => ({ ...prev, purpose: event.target.value }))
                                            }
                                            required
                                        >
                                            <option value="Tập luyện">Tập luyện</option>
                                            <option value="Thi đấu">Thi đấu</option>
                                            <option value="Giao hữu">Giao hữu</option>
                                            <option value="Sự kiện">Sự kiện</option>
                                            <option value="Khác">Khác</option>
                                        </select>
                                    </label>
                                    <label>
                                        Yêu cầu
                                        <select
                                            value={bookingForm.requestType}
                                            onChange={(event) =>
                                                setBookingForm((prev) => ({ ...prev, requestType: event.target.value }))
                                            }
                                            required
                                        >
                                            <option value="Sân nguyên">Sân nguyên</option>
                                            <option value="Sân ghép">Sân ghép</option>
                                        </select>
                                    </label>
                                </div>
                                <div className={`booking-mode-note ${isMatchingCourtBooking ? "matching" : "exclusive"}`}>
                                    <strong>{isMatchingCourtBooking ? "Sân ghép" : "Sân nguyên"}</strong>
                                    <span>
                                        {isMatchingCourtBooking
                                            ? "Bạn đăng ký một suất ghép đội. Quản lý sân sẽ ghép tối đa 2 đội đặt sân ghép trong cùng sân và cùng khung giờ để thi đấu với nhau."
                                            : "Bạn bao sân trong khung giờ này và chịu toàn bộ tiền sân. Hệ thống sẽ không nhận thêm đội khác vào cùng khung giờ."}
                                    </span>
                                </div>
                                <label>
                                    Ghi chú thông tin nếu cần
                                    <textarea
                                        value={bookingForm.notes}
                                        onChange={(event) =>
                                            setBookingForm((prev) => ({ ...prev, notes: event.target.value }))
                                        }
                                        rows={4}
                                    />
                                </label>

                                <div className="checkout-summary mobile">
                                    <h3>{selectedFacility.name}</h3>
                                    <p>Ngày nhận sân: {formatDisplayDate(date)}</p>
                                    <p>Giờ chơi: {getSelectedSlotLabel(timeSlot)}</p>
                                </div>

                                {bookingMessage && <div className="notice">{bookingMessage}</div>}
                                {bankTransferInfo && (
                                    <div className="bank-transfer-result">
                                        <div>
                                            <span>Trạng thái</span>
                                            <strong className={`bank-transfer-status ${bankTransferInfo.paymentStatus}`}>
                                                {bankTransferInfo.paymentStatus === "paid"
                                                    ? "Đã thanh toán"
                                                    : bankTransferInfo.paymentStatus === "failed"
                                                        ? "Thanh toán lỗi"
                                                        : "Chờ chuyển khoản"}
                                            </strong>
                                        </div>
                                        <div>
                                            <span>Mã thanh toán</span>
                                            <strong>{bankTransferInfo.paymentCode}</strong>
                                        </div>
                                        <div>
                                            <span>Số tiền thanh toán</span>
                                            <strong>{formatMoney(bankTransferInfo.paymentAmount)}</strong>
                                        </div>
                                        <div>
                                            <span>Ngân hàng</span>
                                            <strong>{bankTransferInfo.bankName}</strong>
                                        </div>
                                        <div>
                                            <span>Số tài khoản</span>
                                            <strong>{bankTransferInfo.accountNumber || "Đang cập nhật"}</strong>
                                        </div>
                                        <div>
                                            <span>Chủ tài khoản</span>
                                            <strong>{bankTransferInfo.accountName}</strong>
                                        </div>
                                        <div className="bank-transfer-content">
                                            <span>Nội dung chuyển khoản</span>
                                            <strong>{bankTransferInfo.transferContent}</strong>
                                        </div>
                                        {getVietQrUrl(bankTransferInfo) && (
                                            <img src={getVietQrUrl(bankTransferInfo)} alt="QR chuyển khoản đặt sân" />
                                        )}
                                        <button
                                            className="ghost bank-transfer-check"
                                            type="button"
                                            onClick={handleCheckBankTransferPayment}
                                            disabled={paymentChecking || bankTransferInfo.paymentStatus === "paid"}
                                        >
                                            {paymentChecking ? "Đang kiểm tra..." : "Kiểm tra thanh toán"}
                                        </button>
                                    </div>
                                )}
                                <button className="checkout-submit" type="submit" disabled={bookingSubmitting}>
                                    {bookingSubmitting ? "Đang gửi..." : "Gửi phiếu đặt sân"}
                                </button>
                            </form>

                            <aside className="booking-side-card">
                                <div className="booking-court-name">
                                    <span>Tên sân</span>
                                    <h3>{selectedFacility.name}</h3>
                                </div>
                                <p>Ngày nhận sân: {formatDisplayDate(date)}</p>
                                <p>Giờ chơi: {getSelectedSlotLabel(timeSlot)}</p>
                                <div className="booking-side-media">
                                    <CourtImage facility={selectedFacility} />
                                    <ul>
                                        <li>{selectedFacility.type}</li>
                                        <li>Wifi miễn phí</li>
                                        <li>Có phục vụ nước uống</li>
                                        <li>Hỗ trợ đổi lịch khi trời mưa hoặc có sự cố bất khả kháng</li>
                                        <li>Hoàn lại toàn bộ số tiền đã thanh toán nếu không thể bố trí lịch thay thế</li>
                                        <li>Áp dụng sau khi quản lý xác nhận</li>
                                    </ul>
                                </div>
                            </aside>

                            <aside className="price-card">
                                <h3>Tóm tắt giá</h3>
                                <p className="booking-price-rule">
                                    {isMatchingCourtBooking
                                        ? "Sân ghép: người đặt thanh toán 50% tiền sân, quản lý sẽ ghép thêm 1 đội cùng khung giờ."
                                        : "Sân nguyên: người đặt thanh toán toàn bộ tiền sân."}
                                </p>
                                {isEventBooking && (
                                    <p className="booking-price-rule">
                                        Sự kiện: áp dụng phụ thu cho đèn sân, thiết bị và hỗ trợ tổ chức.
                                    </p>
                                )}
                                {isMatchingCourtBooking && (
                                    <p>
                                        <span>Giá sân gốc</span>
                                        <strong>{formatMoney(courtPrice)}</strong>
                                    </p>
                                )}
                                <p>
                                    <span>{isMatchingCourtBooking ? "Phần tiền sân ghép" : "Giá tiền"}</span>
                                    <strong>{formatMoney(bookingPrice)}</strong>
                                </p>
                                {isEventBooking && (
                                    <p>
                                        <span>Phụ thu sự kiện</span>
                                        <strong>{formatMoney(surcharge)}</strong>
                                    </p>
                                )}
                                <label>
                                    Mã giảm giá nếu có
                                    <div className="promo-row">
                                        <input
                                            value={bookingForm.promoCode}
                                            onChange={handlePromoCodeChange}
                                            placeholder="Nhập mã khuyến mãi"
                                        />
                                        <button type="button" onClick={handleApplyVoucher} disabled={promoApplying}>
                                            {promoApplying ? "Đang kiểm tra..." : "Áp dụng"}
                                        </button>
                                    </div>
                                    {promoMessage && <small className={appliedVoucher ? "promo-message success" : "promo-message"}>{promoMessage}</small>}
                                </label>
                                <div className="price-lines">
                                    <p><span>Tạm tính</span><strong>{formatMoney(subtotalPrice)}</strong></p>
                                    <p><span>Giảm giá</span><strong>{formatMoney(discountAmount)}</strong></p>
                                    <p className="total"><span>Thành tiền</span><strong>{formatMoney(totalPrice)}</strong></p>
                                </div>
                            </aside>

                            <aside className="payment-card">
                                <h3>Hình thức thanh toán</h3>
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="bank_transfer"
                                        checked={bookingForm.paymentMethod === "bank_transfer"}
                                        onChange={(event) =>
                                            setBookingForm((prev) => ({ ...prev, paymentMethod: event.target.value }))
                                        }
                                    />
                                    Chuyển khoản ngân hàng
                                </label>
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="direct"
                                        checked={bookingForm.paymentMethod === "direct"}
                                        onChange={(event) =>
                                            setBookingForm((prev) => ({ ...prev, paymentMethod: event.target.value }))
                                        }
                                    />
                                    Thanh toán trực tiếp
                                </label>
                                <p>
                                    {bookingForm.paymentMethod === "bank_transfer"
                                        ? `Chuyển khoản toàn bộ ${formatMoney(totalPrice)} và ghi đúng mã thanh toán để hệ thống tự xác nhận qua SePay.`
                                        : `Thanh toán toàn bộ ${formatMoney(totalPrice)} trực tiếp tại sân sau khi lịch được duyệt. Bạn không cần chuyển khoản trước.`}
                                    {" "}Khi nhấn gửi phiếu đặt sân, bạn xác nhận đồng ý với điều khoản đặt sân và
                                    chính sách hủy lịch của TVU Sportify.
                                </p>
                            </aside>
                        </div>
                    </section>
                )}

                {!isDetailRoute && (
                    <section className="court-browser">
                        <aside className="court-filter">
                            <h2>Loại sân</h2>
                            <div className="court-filter-list">
                                {types.map((type) => (
                                    <button
                                        key={type}
                                        className={selectedType === type ? "active" : ""}
                                        type="button"
                                        onClick={() => setSelectedType(type)}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </aside>

                        <div className="court-results">
                            <div className="court-results-toolbar">
                                <span>{visibleFacilities.length} sân phù hợp</span>
                                <label className="court-sort-control">
                                    <span>Sắp xếp theo</span>
                                    <select
                                        aria-label="Sắp xếp danh sách sân"
                                        value={sort}
                                        onChange={(event) => setSort(event.target.value)}
                                    >
                                        <option value="default">Mặc định</option>
                                        <option value="price-asc">Giá tăng dần</option>
                                        <option value="price-desc">Giá giảm dần</option>
                                    </select>
                                </label>
                            </div>

                            <div className="court-result-list">
                                {visibleFacilities.map((facility) => (
                                    <article className="court-result-card" key={facility._id}>
                                        <CourtImage facility={facility} />
                                        <div className="court-result-info">
                                            <h2>{facility.name}</h2>
                                            <p className="court-address">Vị trí: {formatFacilityAddress(facility)}</p>
                                            <p><strong>Loại sân:</strong> {facility.type}</p>
                                            <p><strong>Sức chứa:</strong> {facility.capacity || "Đang cập nhật"} người</p>
                                            <p className="court-price">
                                                Giá tiền / 1 giờ: <strong>{formatMoney(facility.pricePerHour)}</strong>
                                            </p>
                                            {facility.isGroupedCourt ? (
                                                <>
                                                    <p className="court-group-summary">
                                                        Gồm {facility.childFacilities.length} sân thành phần:{" "}
                                                        {facility.childFacilities
                                                            .map((childFacility, index) =>
                                                                getGroupedCourtLabel(childFacility, index)
                                                            )
                                                            .join(", ")}
                                                        .
                                                    </p>
                                                    <button
                                                        className="court-book-link"
                                                        type="button"
                                                        onClick={() =>
                                                            setOpenGroupedCourtKey((current) =>
                                                                current === facility._id ? "" : facility._id
                                                            )
                                                        }
                                                    >
                                                        Chọn sân
                                                    </button>
                                                    {openGroupedCourtKey === facility._id && (
                                                        <div className="court-child-picker">
                                                            {facility.childFacilities.map((childFacility, index) => (
                                                                <button
                                                                    key={childFacility._id}
                                                                    type="button"
                                                                    onClick={() => handleSelectFacility(childFacility)}
                                                                >
                                                                    {getGroupedCourtLabel(childFacility, index)}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                </>
                                            ) : (
                                                <button
                                                    className="court-book-link"
                                                    type="button"
                                                    onClick={() => handleSelectFacility(facility)}
                                                >
                                                    Chọn sân
                                                </button>
                                            )}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {selectedTimelineSlot && (
                    <div className="timeline-modal-backdrop" role="dialog" aria-modal="true">
                        <section className="timeline-modal">
                            <div className="timeline-modal-head">
                                <div>
                                    <span>
                                        {selectedTimelineSlot.status === "maintenance"
                                            ? "Bảo trì"
                                            : selectedTimelineSlot.status === "matching"
                                                ? "Sân ghép"
                                                : "Sân nguyên"}
                                    </span>
                                    <h2>
                                        {selectedTimelineSlot.status === "maintenance"
                                            ? "Thông tin lịch bảo trì"
                                            : "Thông tin lịch đã đặt"}
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSelectedTimelineSlot(null)}
                                >
                                    Đóng
                                </button>
                            </div>
                            <div className="timeline-modal-grid booked-slot-detail">
                                <dl>
                                    <dt>Tên sân</dt>
                                    <dd>{selectedTimelineSlot.courtName}</dd>
                                    <dt>Loại sân</dt>
                                    <dd>{selectedTimelineSlot.courtType}</dd>
                                    {selectedTimelineSlot.status === "maintenance" && (
                                        <>
                                            <dt>Nội dung</dt>
                                            <dd>{selectedTimelineSlot.maintenanceTitle || "Bảo trì sân"}</dd>
                                        </>
                                    )}
                                    <dt>{selectedTimelineSlot.status === "maintenance" ? "Ngày bảo trì" : "Ngày thi đấu"}</dt>
                                    <dd>{formatDisplayDate(selectedTimelineSlot.date)}</dd>
                                    <dt>Khung giờ</dt>
                                    <dd>{selectedTimelineSlot.startTime} - {selectedTimelineSlot.endTime}</dd>
                                    {selectedTimelineSlot.status !== "maintenance" && (
                                        <>
                                            <dt>Yêu cầu đặt sân</dt>
                                            <dd>{selectedTimelineSlot.status === "matching" ? "Sân ghép" : "Sân nguyên"}</dd>
                                        </>
                                    )}
                                    <dt>Trạng thái</dt>
                                    <dd>
                                        {selectedTimelineSlot.status === "maintenance"
                                            ? selectedTimelineSlot.bookingStatus === "in_progress"
                                                ? "Đang thực hiện - không thể đặt sân"
                                                : "Đã lên lịch - không thể đặt sân"
                                            : selectedTimelineSlot.bookingStatus === "pending"
                                            ? "Chờ duyệt"
                                            : selectedTimelineSlot.status === "matching"
                                            ? selectedTimelineSlot.bookings.length >= 2
                                                ? "Đang hoạt động - đã ghép đủ đội"
                                                : "Đang hoạt động - chờ ghép thêm đội"
                                            : "Đang hoạt động - đã bao sân"}
                                    </dd>
                                    {selectedTimelineSlot.status === "matching" && (
                                        <>
                                            <dt>Ghép đội</dt>
                                            <dd>
                                                {selectedTimelineSlot.bookings.length >= 2
                                                    ? "Ghép đội thành công"
                                                    : "Đang tìm kiếm đối thủ"}
                                            </dd>
                                        </>
                                    )}
                                    {selectedTimelineSlot.status === "matching" &&
                                        selectedTimelineSlot.bookings.length < 2 && (
                                            <dd className="timeline-quick-booking">
                                                <button
                                                    type="button"
                                                    onClick={() => handleJoinMatchingSlot(selectedTimelineSlot)}
                                                >
                                                    Đặt sân ghép khung giờ này
                                                </button>
                                            </dd>
                                        )}
                                </dl>
                                <div className="booked-team-list">
                                    {selectedTimelineSlot.status === "maintenance" ? (
                                        <article className="booked-team-card maintenance-detail">
                                            <span>Khung giờ tạm khóa</span>
                                            <h3>Không thể đặt sân</h3>
                                            <p>Sân được tạm khóa để thực hiện công tác bảo trì trong toàn bộ thời gian này.</p>
                                            <p>Vui lòng chọn sân hoặc khung giờ khác.</p>
                                        </article>
                                    ) : selectedTimelineSlot.bookings.map((booking, index) => (
                                        <article className="booked-team-card" key={booking._id}>
                                            <span>{selectedTimelineSlot.status === "matching" ? `Đội ${index + 1}` : "Người đặt sân"}</span>
                                            <h3>{booking.requesterName || "Đang cập nhật"}</h3>
                                            <p>
                                                <strong>Yêu cầu:</strong>{" "}
                                                {isMatchingBooking(booking) ? "Sân ghép" : booking.requestType || "Sân nguyên"}
                                            </p>
                                            <p><strong>Mục đích:</strong> {booking.purpose || "Đang cập nhật"}</p>
                                            <p><strong>Trạng thái phiếu:</strong> {booking.status === "pending" ? "Chờ duyệt" : "Đã duyệt"}</p>
                                        </article>
                                    ))}
                                </div>
                            </div>
                        </section>
                    </div>
                )}
            </main>

            <PublicFooter />
        </div>
    );
}
