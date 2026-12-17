import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    ArrowLeftRight,
    Wrench,
    History,
    Users
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
    const { user } = useAuth();

    const menuItems = [
        { name: "Dashboard", path: "/", icon: LayoutDashboard },
        { name: "Equipment", path: "/equipment", icon: Package },
        { name: "Borrowings", path: "/borrowings", icon: ArrowLeftRight },
        { name: "Maintenance", path: "/maintenance", icon: Wrench },
        { name: "History", path: "/history", icon: History }
    ];

    if (user?.role === "Admin") {
        menuItems.push({
            name: "Users",
            path: "/users",
            icon: Users
        });
    }

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <h2>LabTrack</h2>
                <span>Laboratory Management</span>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                isActive ? "nav-item active" : "nav-item"
                            }
                        >
                            <Icon size={19} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <p>{user?.name}</p>
                <span>{user?.role}</span>
            </div>
        </aside>
    );
};

export default Sidebar;