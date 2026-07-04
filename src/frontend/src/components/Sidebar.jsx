import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
    { to: "/app", label: "Dashboard", icon: "\u25c9", roles: ["admin", "manager", "requester"] },
    { to: "/app/equipment", label: "S\u00e2n", icon: "\u26bd", roles: ["admin", "manager"] },
    {
        to: "/app/booking",
        label: "Qu\u1ea3n l\u00fd phi\u1ebfu \u0111\u1eb7t",
        icon: "\u25a1",
        roles: ["admin", "manager", "requester"],
    },
    { to: "/app/approvals", label: "Duy\u1ec7t l\u1ecbch", icon: "\u2713", roles: ["admin", "manager"] },
    { to: "/app/news", label: "Tin t\u1ee9c", icon: "\u25d2", roles: ["admin", "manager"] },
    { to: "/app/users", label: "Qu\u1ea3n l\u00fd t\u00e0i kho\u1ea3n", icon: "\u265f", roles: ["admin"] },
    { to: "/app/analytics", label: "B\u00e1o c\u00e1o th\u1ed1ng k\u00ea", icon: "\u25a5", roles: ["admin", "manager"] },
    {
        to: "/app/other/vouchers",
        label: "Kh\u00e1c",
        icon: "\u270e",
        roles: ["admin", "manager"],
        children: [
            { to: "/app/other/vouchers", label: "M\u00e3 gi\u1ea3m gi\u00e1", icon: "\u25a3", roles: ["admin"] },
            { to: "/app/other/contacts", label: "Li\u00ean h\u1ec7", icon: "\u25cf", roles: ["admin", "manager"] },
        ],
    },
];

export default function Sidebar() {
    const { user } = useAuth();
    const { pathname } = useLocation();
    const role = user?.role;
    const [expandedBranches, setExpandedBranches] = useState(() => ({
        other: pathname.startsWith("/app/other"),
    }));

    useEffect(() => {
        if (pathname.startsWith("/app/other")) {
            setExpandedBranches((prev) => ({ ...prev, other: true }));
        }
    }, [pathname]);

    const filteredLinks = links
        .map((item) => ({
            ...item,
            children: item.children?.filter((child) => !role || child.roles.includes(role)),
        }))
        .filter((item) => (!role || item.roles.includes(role)) && (!item.children || item.children.length > 0));

    return (
        <aside className="sidebar">
            <div className="brand-block">
                <span className="logo-mark">{"\u26bd"}</span>
                <div>
                    <div className="brand-name">TVU Sportify</div>
                    <span className="brand-subtitle">{"Qu\u1ea3n l\u00fd s\u00e2n th\u1ec3 thao"}</span>
                </div>
            </div>
            <nav className="side-links">
                {filteredLinks.map((item) => {
                    const isBranchActive = Boolean(item.children && pathname.startsWith("/app/other"));
                    const isBranchOpen = Boolean(item.children && expandedBranches.other);
                    return (
                        <div className="side-branch" key={item.to}>
                            {item.children ? (
                                <button
                                    className={isBranchActive ? "side-link active" : "side-link"}
                                    type="button"
                                    aria-expanded={isBranchOpen}
                                    aria-controls="side-subnav-other"
                                    onClick={() =>
                                        setExpandedBranches((prev) => ({
                                            ...prev,
                                            other: !prev.other,
                                        }))
                                    }
                                >
                                    <span className="side-icon">{item.icon}</span>
                                    <span>{item.label}</span>
                                    <span className="side-caret" aria-hidden="true">›</span>
                                </button>
                            ) : (
                                <NavLink
                                    to={item.to}
                                    end={item.to === "/app"}
                                    className={({ isActive }) => isActive ? "side-link active" : "side-link"}
                                >
                                    <span className="side-icon">{item.icon}</span>
                                    <span>{item.label}</span>
                                    {["/app/booking", "/app/analytics", "/app/equipment"].includes(item.to) && (
                                        <span className="side-caret">{"\u203a"}</span>
                                    )}
                                </NavLink>
                            )}

                            {item.children && (
                                <div
                                    id="side-subnav-other"
                                    className={isBranchOpen ? "side-subnav open" : "side-subnav"}
                                    aria-hidden={!isBranchOpen}
                                >
                                    {item.children.map((child) => (
                                        <NavLink
                                            key={child.to}
                                            to={child.to}
                                            className={({ isActive }) =>
                                                isActive ? "side-sub-link active" : "side-sub-link"
                                            }
                                        >
                                            <span>{child.icon}</span>
                                            {child.label}
                                        </NavLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>
        </aside>
    );
}
