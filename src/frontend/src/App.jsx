import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import AnalyticsPage from "./pages/AnalyticsPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ApprovalsPage from "./pages/ApprovalsPage.jsx";
import BookingPage from "./pages/BookingPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import EquipmentPage from "./pages/EquipmentPage.jsx";
import LoginScreen from "./pages/LoginScreen.jsx";
import NewsManagementPage from "./pages/NewsManagementPage.jsx";
import NewsDetailPage from "./pages/NewsDetailPage.jsx";
import NewsPage from "./pages/NewsPage.jsx";
import OtherManagementPage from "./pages/OtherManagementPage.jsx";
import PublicCourtsPage from "./pages/PublicCourtsPage.jsx";
import PublicHome from "./pages/PublicHome.jsx";
import UserActivityPage from "./pages/UserActivityPage.jsx";
import UsersPage from "./pages/UsersPage.jsx";

function ProtectedLayout() {
    const { user, isReady } = useAuth();
    if (!isReady) {
        return <div className="centered muted">Đang tải phiên đăng nhập...</div>;
    }
    if (!user) {
        return <Navigate to="/login?type=staff" replace />;
    }
    if (user.role === "requester") {
        return <Navigate to="/san" replace />;
    }
    return <Layout />;
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <ScrollToTop />
                <Routes>
                    <Route path="/" element={<PublicHome />} />
                    <Route path="/lien-he" element={<ContactPage />} />
                    <Route path="/tin-tuc" element={<NewsPage />} />
                    <Route path="/tin-tuc/:identifier" element={<NewsDetailPage />} />
                    <Route path="/ve-chung-toi" element={<AboutPage />} />
                    <Route path="/san" element={<PublicCourtsPage />} />
                    <Route path="/san/:facilityId" element={<PublicCourtsPage />} />
                    <Route path="/san/:facilityId/dat-san" element={<PublicCourtsPage />} />
                    <Route path="/tai-khoan/lich-su" element={<UserActivityPage />} />
                    <Route path="/login" element={<LoginScreen />} />
                    <Route path="/app" element={<ProtectedLayout />}>
                        <Route index element={<DashboardPage />} />
                        <Route path="booking" element={<BookingPage />} />
                        <Route path="approvals" element={<ApprovalsPage />} />
                        <Route path="equipment" element={<EquipmentPage />} />
                        <Route path="news" element={<NewsManagementPage />} />
                        <Route path="analytics" element={<AnalyticsPage />} />
                        <Route path="users" element={<UsersPage />} />
                        <Route path="other" element={<Navigate to="/app/other/vouchers" replace />} />
                        <Route path="other/vouchers" element={<OtherManagementPage />} />
                        <Route path="other/contacts" element={<OtherManagementPage />} />
                    </Route>
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}
