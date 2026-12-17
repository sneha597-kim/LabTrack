
import { useEffect, useState } from "react";
import api from "../services/api";
import { Plus, Search, RefreshCw, Pencil, Archive } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AddEquipmentModal from "../components/AddEquipmentModal";
import EditEquipmentModal from "../components/EditEquipmentModal";

const Equipment = () => {
    const { user } = useAuth();

    const [equipment, setEquipment] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedEquipment, setSelectedEquipment] = useState(null);

    const handleRetire = async (item) => {
    const confirmed = window.confirm(
        `Are you sure you want to retire ${item.name}?`
    );

    if (!confirmed) return;

    try {
        await api.delete(`/equipment/${item._id}`);
        fetchEquipment();
    } catch (error) {
        alert(
            error.response?.data?.message ||
            "Unable to retire equipment."
        );
    }
};

    const fetchEquipment = async () => {
        try {
            const response = await api.get("/equipment");
            setEquipment(response.data.equipment);
            setError("");
        } catch (error) {
            setError("Unable to load equipment.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEquipment();
    }, []);

    const filteredEquipment = equipment.filter((item) =>
        `${item.name} ${item.assetTag} ${item.category}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="equipment-page">
            <div className="page-heading">
                <div>
                    <h1>Equipment Inventory</h1>
                    <p>Manage and monitor laboratory equipment.</p>
                </div>

                {user?.role === "Admin" && (
                    <button
                        className="primary-button"
                        onClick={() => setShowAddModal(true)}
                    >
                        <Plus size={18} />
                        Add Equipment
                    </button>
                )}
            </div>

            <div className="equipment-toolbar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search equipment..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <button
                    className="secondary-button"
                    onClick={fetchEquipment}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {error && <p className="error-message">{error}</p>}

            {loading ? (
                <p>Loading equipment...</p>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Equipment</th>
                                <th>Asset Tag</th>
                                <th>Category</th>
                                <th>Location</th>
                                <th>Total</th>
                                <th>Available</th>
                                <th>Status</th>
                                {user?.role === "Admin" && <th>Actions</th>}
                            </tr>
                        </thead>

                        <tbody>
                            {filteredEquipment.map((item) => (
                                <tr key={item._id}>
                                    <td>{item.name}</td>
                                    <td>{item.assetTag}</td>
                                    <td>{item.category}</td>
                                    <td>{item.location}</td>
                                    <td>{item.totalQuantity}</td>
                                    <td>{item.availableQuantity}</td>
                                    <td>
                                        <span
                                            className={`status-badge ${item.status.toLowerCase()}`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>

                                    {user?.role === "Admin" && (
                                        <td>
    <div className="action-buttons">
        <button
            className="icon-button"
            title="Edit equipment"
            onClick={() => setSelectedEquipment(item)}
        >
            <Pencil size={16} />
        </button>

        <button
            className="icon-button retire-button"
            title="Retire equipment"
            onClick={() => handleRetire(item)}
        >
            <Archive size={16} />
        </button>
    </div>
</td>
                                    )}
                                </tr>
                            ))}

                            {filteredEquipment.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={user?.role === "Admin" ? 8 : 7}
                                        className="empty-state"
                                    >
                                        No equipment found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {showAddModal && (
                <AddEquipmentModal
                    onClose={() => setShowAddModal(false)}
                    onSuccess={fetchEquipment}
                />
            )}

            {selectedEquipment && (
                <EditEquipmentModal
                    equipment={selectedEquipment}
                    onClose={() => setSelectedEquipment(null)}
                    onSuccess={fetchEquipment}
                />
            )}
        </div>
    );
};

export default Equipment;
