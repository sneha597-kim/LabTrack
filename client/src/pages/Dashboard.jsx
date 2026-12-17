import { useEffect, useState } from "react";
import api from "../services/api";
import {
    Package,
    CheckCircle,
    ArrowLeftRight,
    AlertTriangle,
    Wrench
} from "lucide-react";

const Dashboard = () => {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get("/dashboard/summary");
                setSummary(response.data.summary);
            } catch (error) {
                setError("Unable to load dashboard statistics.");
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const cards = summary ? [
        {
            title: "Total Equipment",
            value: summary.totalEquipment,
            icon: Package,
            color: "blue"
        },
        {
            title: "Available Units",
            value: summary.availableEquipment,
            icon: CheckCircle,
            color: "green"
        },
        {
            title: "Active Borrowings",
            value: summary.activeBorrowings,
            icon: ArrowLeftRight,
            color: "purple"
        },
        {
            title: "Overdue Borrowings",
            value: summary.overdueBorrowings,
            icon: AlertTriangle,
            color: "red"
        },
        {
            title: "Active Maintenance",
            value: summary.activeMaintenance,
            icon: Wrench,
            color: "orange"
        }
    ] : [];

    if (loading) return <p>Loading dashboard...</p>;

    if (error) return <p className="error-message">{error}</p>;

    return (
        <div className="dashboard-page">
            <div className="page-heading">
                <div>
                    <h1>Dashboard</h1>
                    <p>Overview of your laboratory assets and activities.</p>
                </div>
            </div>

            <div className="stats-grid">
                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div className="stat-card" key={card.title}>
                            <div className={`stat-icon ${card.color}`}>
                                <Icon size={23} />
                            </div>

                            <div>
                                <p>{card.title}</p>
                                <h2>{card.value}</h2>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Dashboard;