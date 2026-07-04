const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000/api";

let authToken = localStorage.getItem("tvugym_token");

export function setToken(nextToken) {
    authToken = nextToken;
    if (nextToken) {
        localStorage.setItem("tvugym_token", nextToken);
    } else {
        localStorage.removeItem("tvugym_token");
    }
}

async function request(path, options = {}) {
    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {}),
    };
    if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
    }
    const response = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers,
    });
    const text = await response.text();
    let data = null;
    try {
        data = text ? JSON.parse(text) : null;
    } catch {
        data = null;
    }
    if (!response.ok) {
        const rawMessage = data?.message || data?.detail || data?.error;
        const message = Array.isArray(rawMessage)
            ? rawMessage.join(". ")
            : rawMessage || "Yêu cầu không thành công";
        throw new Error(message);
    }
    return data;
}

export const apiClient = {
    login: (payload) => request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
    register: (payload) => request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
    getMe: () => request("/auth/me"),
    getUsers: (filters = {}) => {
        const query = new URLSearchParams(filters).toString();
        return request(query ? `/users?${query}` : "/users");
    },
    createUser: (payload) => request("/users", { method: "POST", body: JSON.stringify(payload) }),
    updateUserRole: (id, payload) =>
        request(`/users/${id}/role`, { method: "PATCH", body: JSON.stringify(payload) }),
    updateUserStatus: (id, payload) =>
        request(`/users/${id}/status`, { method: "PATCH", body: JSON.stringify(payload) }),
    deleteUser: (id) => request(`/users/${id}`, { method: "DELETE" }),
    getFacilities: () => request("/facilities"),
    getPublicFacilities: () => request("/public/facilities"),
    createFacility: (payload) => request("/facilities", { method: "POST", body: JSON.stringify(payload) }),
    updateFacility: (id, payload) =>
        request(`/facilities/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
    deleteFacility: (id) => request(`/facilities/${id}`, { method: "DELETE" }),
    getBookings: (filters = {}) => {
        if (typeof filters === "string") {
            return request(filters ? `/bookings?status=${encodeURIComponent(filters)}` : "/bookings");
        }
        const query = new URLSearchParams(
            Object.entries(filters).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return request(query ? `/bookings?${query}` : "/bookings");
    },
    getMyBookings: () => request("/bookings/me/history"),
    checkBookingAvailability: (params) => {
        const query = new URLSearchParams(params).toString();
        return request(`/public/bookings/availability?${query}`);
    },
    getPublicBookingTimeline: (params = {}) => {
        const query = new URLSearchParams(
            Object.entries(params).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return request(`/public/bookings/timeline?${query}`);
    },
    createBooking: (payload) => request("/bookings", { method: "POST", body: JSON.stringify(payload) }),
    createPublicBooking: (payload) =>
        request("/public/bookings", { method: "POST", body: JSON.stringify(payload) }),
    getPublicBookingPayment: (id, params = {}) => {
        const query = new URLSearchParams(
            Object.entries(params).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return request(query ? `/public/bookings/${id}/payment?${query}` : `/public/bookings/${id}/payment`);
    },
    checkPublicBookingPayment: (id, params = {}) => {
        const query = new URLSearchParams(
            Object.entries(params).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return request(query ? `/public/bookings/${id}/payment/check?${query}` : `/public/bookings/${id}/payment/check`, {
            method: "POST",
        });
    },
    updateBooking: (id, payload) =>
        request(`/bookings/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
    updateBookingStatus: (id, payload) =>
        request(`/bookings/${id}/status`, { method: "PATCH", body: JSON.stringify(payload) }),
    updateBookingPayment: (id, payload) =>
        request(`/bookings/${id}/payment`, { method: "PATCH", body: JSON.stringify(payload) }),
    pairMatchingBookings: (payload) =>
        request("/bookings/matching/pair", { method: "PATCH", body: JSON.stringify(payload) }),
    deleteBooking: (id) => request(`/bookings/${id}`, { method: "DELETE" }),
    getMaintenance: () => request("/maintenance"),
    createMaintenance: (payload) =>
        request("/maintenance", { method: "POST", body: JSON.stringify(payload) }),
    updateMaintenance: (id, payload) =>
        request(`/maintenance/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
    updateMaintenanceStatus: (id, payload) =>
        request(`/maintenance/${id}/status`, { method: "PATCH", body: JSON.stringify(payload) }),
    deleteMaintenance: (id) => request(`/maintenance/${id}`, { method: "DELETE" }),
    getRevenue: () => request("/revenue"),
    createRevenue: (payload) => request("/revenue", { method: "POST", body: JSON.stringify(payload) }),
    updateRevenue: (id, payload) =>
        request(`/revenue/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
    deleteRevenue: (id) => request(`/revenue/${id}`, { method: "DELETE" }),
    getRevenueSummary: (month) =>
        request(month ? `/revenue/summary?month=${encodeURIComponent(month)}` : "/revenue/summary"),
    createContactRequest: (payload) =>
        request("/public/contact-requests", { method: "POST", body: JSON.stringify(payload) }),
    lookupContactRequests: (params = {}) => {
        const query = new URLSearchParams(
            Object.entries(params).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return request(`/public/contact-requests/lookup?${query}`);
    },
    getMyContactRequests: () => request("/contact-requests/me/history"),
    getContactRequests: (filters = {}) => {
        const query = new URLSearchParams(
            Object.entries(filters).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return request(query ? `/contact-requests?${query}` : "/contact-requests");
    },
    updateContactRequest: (id, payload) =>
        request(`/contact-requests/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
    getVouchers: (filters = {}) => {
        const query = new URLSearchParams(
            Object.entries(filters).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return request(query ? `/vouchers?${query}` : "/vouchers");
    },
    createVoucher: (payload) => request("/vouchers", { method: "POST", body: JSON.stringify(payload) }),
    updateVoucher: (id, payload) =>
        request(`/vouchers/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
    deleteVoucher: (id) => request(`/vouchers/${id}`, { method: "DELETE" }),
    validateVoucher: (code, params = {}) => {
        const query = new URLSearchParams(
            Object.entries({ code, ...params }).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return request(`/public/vouchers/validate?${query}`);
    },
    getPublicNews: (filters = {}) => {
        const query = new URLSearchParams(
            Object.entries(filters).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return request(query ? `/public/news?${query}` : "/public/news");
    },
    getPublicNewsArticle: (identifier) => request(`/public/news/${encodeURIComponent(identifier)}`),
    getPublicNewsCategories: () => request("/public/news/categories"),
    getNews: (filters = {}) => {
        const query = new URLSearchParams(
            Object.entries(filters).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return request(query ? `/news?${query}` : "/news");
    },
    createNews: (payload) => request("/news", { method: "POST", body: JSON.stringify(payload) }),
    updateNews: (id, payload) => request(`/news/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
    deleteNews: (id) => request(`/news/${id}`, { method: "DELETE" }),
    getNewsCategories: (filters = {}) => {
        const query = new URLSearchParams(
            Object.entries(filters).filter(([, value]) => value !== undefined && value !== "")
        ).toString();
        return request(query ? `/news/categories?${query}` : "/news/categories");
    },
    createNewsCategory: (payload) => request("/news/categories", { method: "POST", body: JSON.stringify(payload) }),
    updateNewsCategory: (id, payload) =>
        request(`/news/categories/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
    deleteNewsCategory: (id) => request(`/news/categories/${id}`, { method: "DELETE" }),
};
