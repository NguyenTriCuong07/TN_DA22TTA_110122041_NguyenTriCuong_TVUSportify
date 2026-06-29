export const NEWS_STORAGE_KEY = "tvu_admin_news";
export const NEWS_DELETED_STORAGE_KEY = "tvu_admin_news_deleted";

export const NEWS_CATEGORIES = ["Thông báo", "Sự kiện", "Lịch thi đấu", "Bảo trì", "Quy định sử dụng"];

export const defaultNewsItems = [
    {
        id: "khanh-thanh-san-bong-da-co-nhan-tao-tvu",
        slug: "khanh-thanh-san-bong-da-co-nhan-tao-tvu",
        title: "Khánh thành sân bóng đá cỏ nhân tạo tại Trường Đại học Trà Vinh",
        category: "Sự kiện",
        date: "2023-04-29",
        summary:
            "Trường Đại học Trà Vinh đưa vào sử dụng sân bóng đá cỏ nhân tạo tại khu I, tạo thêm không gian luyện tập, thi đấu và tổ chức hoạt động thể thao cho sinh viên, cán bộ giảng viên.",
        content:
            "Ngày 28/04/2023, Trường Đại học Trà Vinh tổ chức lễ khánh thành sân bóng đá cỏ nhân tạo tại khu I. Công trình được đưa vào sử dụng cùng thời điểm diễn ra hoạt động giao lưu bóng đá chào mừng các ngày lễ lớn trong tháng 4 và tháng 5.\n\nSân bóng đá cỏ nhân tạo góp phần phục vụ giảng dạy, học tập giáo dục thể chất, đồng thời tạo môi trường rèn luyện thể thao lành mạnh cho học sinh, sinh viên, cán bộ và giảng viên. Công trình cũng hỗ trợ tốt hơn cho các hoạt động đào tạo liên quan đến quản lý thể dục thể thao.\n\nTheo thông tin từ Trường Đại học Trà Vinh, sân được xây dựng trong khoảng hai tháng, có tổng diện tích 3.080 m2, gồm 3 sân 5 người có thể ghép thành 1 sân 7 người, với kinh phí đầu tư hơn 1 tỷ đồng.\n\nTrong khuôn khổ sự kiện, giải bóng đá nam tranh cúp TVU diễn ra với sự tham gia của bốn đội. Đội Trường Đại học Trà Vinh giành chức vô địch sau chiến thắng 1-0 trong trận chung kết.\n\nNguồn tham khảo: https://www.tvu.edu.vn/khanh-thanh-san-bong-da-co-nhan-tao-va-giao-luu-bong-da-tai-truong-dai-hoc-tra-vinh/",
        status: "published",
        imageType: "football",
        imageUrl: "https://www.tvu.edu.vn/wp-content/uploads/2023/04/IMG_2872.jpg",
        featured: true,
        important: true,
    },
    {
        id: "khanh-thanh-khu-giang-day-luyen-tap-the-duc-the-thao-tvu",
        slug: "khanh-thanh-khu-giang-day-luyen-tap-the-duc-the-thao-tvu",
        title: "Khánh thành khu giảng dạy và luyện tập thể dục thể thao",
        category: "Sự kiện",
        date: "2024-10-12",
        summary:
            "Trường Đại học Trà Vinh đưa vào sử dụng khu giảng dạy và luyện tập thể dục thể thao, bổ sung không gian học tập, thi đấu và rèn luyện cho sinh viên.",
        content:
            "Ngày 12/10/2024, Trường Đại học Trà Vinh khánh thành và đưa vào sử dụng công trình khu giảng dạy và luyện tập thể dục thể thao. Công trình góp phần tăng cường cơ sở vật chất phục vụ giảng dạy giáo dục thể chất, luyện tập và tổ chức các hoạt động thể thao trong trường.\n\nKhu giảng dạy và luyện tập được khởi công từ ngày 07/06/2024, gồm hạng mục nhà thi đấu diện tích 754 m2, sân tennis diện tích 790 m2, cùng sân đường và hệ thống thoát nước. Tổng mức đầu tư công trình là 5,7 tỷ đồng.\n\nViệc hoàn thành công trình tạo thêm điều kiện để sinh viên học tập, thi đấu, rèn luyện sức khỏe và phát triển thể chất. Đây cũng là một phần trong định hướng hiện đại hóa cơ sở vật chất, nâng cao chất lượng đào tạo và mở rộng quy mô hoạt động của Trường Đại học Trà Vinh.\n\nDịp này, Khoa Giáo dục thể chất trao quyết định thành lập các câu lạc bộ thể thao gồm bóng đá nam, bóng đá nữ, bóng chuyền, bi sắt và pickleball, góp phần mở rộng phong trào thể dục thể thao trong sinh viên.\n\nNguồn tham khảo: https://www.tvu.edu.vn/khanh-thanh-khu-giang-day-va-luyen-tap-the-duc-the-thao/",
        status: "published",
        imageType: "facility",
        imageUrl: "https://www.tvu.edu.vn/wp-content/uploads/2025/06/P1210126.jpg",
        featured: false,
        important: true,
    },
    {
        id: "bao-tri-thang-6",
        title: "Thông báo lịch bảo trì nhà thi đấu tháng 6",
        category: "Bảo trì",
        date: "2026-06-10",
        summary: "Nhà thi đấu TVU tiến hành kiểm tra mặt sân, hệ thống chiếu sáng và thiết bị hỗ trợ trong tháng 6.",
        content:
            "Ban quản lý sẽ bảo trì theo từng khu vực để hạn chế ảnh hưởng đến lịch đặt sân. Người dùng vui lòng kiểm tra trạng thái sân trước khi gửi yêu cầu đặt lịch.",
        status: "published",
        imageType: "maintenance",
        featured: true,
        important: true,
    },
    {
        id: "giai-bong-da-sinh-vien",
        title: "Giải bóng đá sinh viên mở rộng TVU 2026",
        category: "Sự kiện",
        date: "2026-06-08",
        summary: "Sự kiện thể thao dành cho sinh viên các khoa với lịch thi đấu tập trung tại cụm sân bóng đá nhân tạo.",
        content:
            "Các đội đăng ký theo đơn vị khoa, lớp. Lịch thi đấu chính thức sẽ được cập nhật trên hệ thống sau khi ban tổ chức hoàn tất bốc thăm.",
        status: "published",
        imageType: "football",
        featured: false,
        important: true,
    },
    {
        id: "quy-dinh-dat-san-moi",
        title: "Cập nhật quy định đặt sân mới",
        category: "Quy định sử dụng",
        date: "2026-06-06",
        summary: "Người dùng cần đăng nhập tài khoản, chọn đúng ngày giờ và chờ duyệt trước khi sử dụng sân.",
        content:
            "Các phiếu đặt sân phải có thông tin liên hệ hợp lệ. Trường hợp trùng lịch hoặc không đúng quy định, ban quản lý có quyền từ chối yêu cầu.",
        status: "draft",
        imageType: "rules",
        featured: false,
        important: false,
    },
    {
        id: "lich-thi-dau-bong-chuyen",
        title: "Lịch thi đấu bóng chuyền giao hữu tuần này",
        category: "Lịch thi đấu",
        date: "2026-06-05",
        summary: "Cập nhật khung giờ thi đấu giao hữu bóng chuyền trong nhà dành cho sinh viên và cán bộ.",
        content: "Các đội tham gia cần có mặt trước giờ thi đấu 15 phút để làm thủ tục điểm danh và nhận sân.",
        status: "published",
        imageType: "volleyball",
        featured: false,
        important: false,
    },
    {
        id: "kiem-tra-thiet-bi",
        title: "Kiểm tra thiết bị cầu lông và pickleball",
        category: "Bảo trì",
        date: "2026-06-03",
        summary: "Ban quản lý kiểm kê lưới, trụ, vạch sân và thiết bị phụ trợ tại khu nhà thi đấu.",
        content:
            "Người dùng phát hiện thiết bị hư hỏng có thể gửi yêu cầu liên hệ để được hỗ trợ xử lý nhanh hơn.",
        status: "published",
        imageType: "facility",
        featured: false,
        important: false,
    },
    {
        id: "mo-khung-gio-toi",
        title: "Mở thêm khung giờ buổi tối cho sân bóng rổ",
        category: "Thông báo",
        date: "2026-06-01",
        summary: "Sân bóng rổ bổ sung khung giờ 19:00 - 21:00 vào các ngày trong tuần khi không có lịch sự kiện.",
        content:
            "Khung giờ mới được áp dụng thử nghiệm trong tháng 6. Người dùng có thể kiểm tra sân nguyên trực tiếp trên trang Đặt sân.",
        status: "published",
        imageType: "basketball",
        featured: false,
        important: true,
    },
];

const defaultNewsById = new Map(defaultNewsItems.map((item) => [item.id, item]));

export function repairMojibakeText(value) {
    if (typeof value !== "string" || !/[ÃÂÄĂÆ¢]|Âº|Â»|[\u0080-\u009f]/.test(value)) return value;

    try {
        return decodeURIComponent(escape(value));
    } catch {
        return value;
    }
}

export function normalizeNewsItem(item) {
    const defaultItem = defaultNewsById.get(item.id);
    const pickText = (field, fallback = "") => {
        const value = repairMojibakeText(item[field] || "");
        return value.includes("�") && defaultItem?.[field] ? defaultItem[field] : value || fallback;
    };

    return {
        ...item,
        id: item.id || item._id,
        title: pickText("title"),
        category: pickText("category", NEWS_CATEGORIES[0]),
        summary: pickText("summary"),
        content: pickText("content") || repairMojibakeText(item.body || ""),
        date: item.date || item.publishedAt || item.createdAt || new Date().toISOString().slice(0, 10),
        imageType: item.imageType || item.image || "schedule",
        imageUrl: item.imageUrl || "",
        status: item.status || "published",
        featured: Boolean(item.featured),
        important: Boolean(item.important),
    };
}

export function loadNewsItems() {
    try {
        const saved = JSON.parse(localStorage.getItem(NEWS_STORAGE_KEY) || "null");
        const deletedIds = new Set(JSON.parse(localStorage.getItem(NEWS_DELETED_STORAGE_KEY) || "[]"));
        if (Array.isArray(saved)) {
            const savedIds = new Set(saved.map((item) => item.id || item._id || item.slug));
            const missingDefaults = defaultNewsItems.filter(
                (item) =>
                    !savedIds.has(item.id) &&
                    !savedIds.has(item.slug) &&
                    !deletedIds.has(item.id) &&
                    !deletedIds.has(item.slug)
            );
            return [...missingDefaults, ...saved].map(normalizeNewsItem);
        }
    } catch {
        return defaultNewsItems.map(normalizeNewsItem);
    }
    return defaultNewsItems.map(normalizeNewsItem);
}

export function saveNewsItems(items) {
    localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(items.map(normalizeNewsItem)));
}

export function markNewsItemDeleted(item) {
    const deletedIds = new Set(JSON.parse(localStorage.getItem(NEWS_DELETED_STORAGE_KEY) || "[]"));
    [item?.id, item?._id, item?.slug].filter(Boolean).forEach((id) => deletedIds.add(id));
    localStorage.setItem(NEWS_DELETED_STORAGE_KEY, JSON.stringify([...deletedIds]));
}
