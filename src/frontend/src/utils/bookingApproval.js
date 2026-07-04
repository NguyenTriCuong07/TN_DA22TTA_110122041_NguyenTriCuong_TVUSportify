export function getBookingApprovalState(startTime, endTime, now = new Date()) {
    const start = new Date(startTime);
    const end = new Date(endTime);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
        return {
            allowed: false,
            actionLabel: "Không hợp lệ",
            reason: "Thời gian đặt sân không hợp lệ.",
        };
    }

    if (start < now) {
        return {
            allowed: false,
            actionLabel: "Quá hạn",
            reason: "Không thể duyệt phiếu đã qua thời gian bắt đầu.",
        };
    }

    const endOfTomorrow = new Date(now);
    endOfTomorrow.setHours(0, 0, 0, 0);
    endOfTomorrow.setDate(endOfTomorrow.getDate() + 2);

    if (start >= endOfTomorrow || end > endOfTomorrow) {
        return {
            allowed: false,
            actionLabel: "Chưa đến hạn",
            reason: "Chỉ được duyệt phiếu trong ngày hôm nay và ngày kế tiếp.",
        };
    }

    return {
        allowed: true,
        actionLabel: "Duyệt",
        reason: "Phiếu đủ điều kiện duyệt.",
    };
}
