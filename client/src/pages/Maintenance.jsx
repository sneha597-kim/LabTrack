
import { useEffect, useState } from "react";
import api from "../services/api";
import { Search, RefreshCw, Plus } from "lucide-react";
import AddMaintenanceModal from "../components/AddMaintenanceModal";
import { useAuth } from "../context/AuthContext";

const Maintenance = () => {
    const [maintenance, setMaintenance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);

    const { user } = useAuth();

    const fetchMaintenance = async () => {
        try {
            const response = await api.get("/maintenance");
            setMaintenance(response.data.maintenanceRecords || []);
            setError("");
        } catch (error) {
            setError("Unable to load maintenance records.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMaintenance();
    }, []);

    const handleStatusUpdate = async (item) => {
        const newStatus = item.status === "Reported"
            ? "In Progress"
            : "Completed";

        try {
            if (newStatus === "Completed") {
                await api.patch(`/maintenance/${item._id}/complete`, {
                    repairCost: 0,
                    resolutionNotes: "Repair completed."
                });
            } else {
                await api.patch(`/maintenance/${item._id}/status`, {
                    status: newStatus
                });
            }

            fetchMaintenance();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to update maintenance status."
            );
        }
    };

    const filteredMaintenance = maintenance.filter((item) =>
        `${item.equipment?.name || ""} ${item.equipment?.assetTag || ""} ${item.issue}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="equipment-page">

            <div className="page-heading">
                <div>
                    <h1>Maintenance</h1>
                    <p>Monitor equipment damage and repair activities.</p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => setShowModal(true)}
                >
                    <Plus size={18} />
                    Report Maintenance
                </button>
            </div>

            <div className="equipment-toolbar">
                <div className="search-box">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search equipment or issue..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <button
                    className="secondary-button"
                    onClick={fetchMaintenance}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {error && <p className="error-message">{error}</p>}

            {loading ? (
                <p>Loading maintenance records...</p>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Equipment</th>
                                <th>Issue</th>
                                <th>Priority</th>
                                <th>Reported By</th>
                                <th>Reported Date</th>
                                <th>Status</th>
                                {user?.role === "Admin" && <th>Actions</th>}
                            </tr>
                        </thead>

                        <tbody>
                            {filteredMaintenance.map((item) => (
                                <tr key={item._id}>
                                    <td>{item.equipment?.name || "Unknown"}</td>
                                    <td>{item.issue}</td>
                                    <td>{item.priority}</td>
                                    <td>{item.reportedBy?.name || "Unknown"}</td>

                                    <td>
                                        {new Date(item.reportedDate).toLocaleDateString()}
                                    </td>

                                    <td>
                                        <span
                                            className={`status-badge ${item.status.toLowerCase().replace(" ", "-")}`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>

                                    {user?.role === "Admin" && (
                                        <td>
                                            {item.status !== "Completed" && (
                                                <button
                                                    className="secondary-button"
                                                    onClick={() => handleStatusUpdate(item)}
                                                >
                                                    {item.status === "Reported"
                                                        ? "Start Repair"
                                                        : "Complete Repair"}
                                                </button>
                                            )}
                                        </td>
                                    )}
                                </tr>
                            ))}

                            {filteredMaintenance.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={user?.role === "Admin" ? "7" : "6"}
                                        className="empty-state"
                                    >
                                        No maintenance records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <AddMaintenanceModal
                    onClose={() => setShowModal(false)}
                    onSuccess={fetchMaintenance}
                />
            )}

        </div>
    );
};

export default Maintenance;
