
import { useEffect, useState } from "react";
import api from "../services/api";
import { Search, RefreshCw, Plus, RotateCcw } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AddBorrowingModal from "../components/AddBorrowingModal";
import ReturnEquipmentModal from "../components/ReturnEquipmentModal";

const Borrowings = () => {
    const { user } = useAuth();

    const [borrowings, setBorrowings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedBorrowing, setSelectedBorrowing] = useState(null);

    const fetchBorrowings = async () => {
        try {
            const response = await api.get("/borrowings");
            setBorrowings(response.data.borrowings);
            setError("");
        } catch (error) {
            setError("Unable to load borrowing records.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBorrowings();
    }, []);

    const filteredBorrowings = borrowings.filter((item) =>
        `${item.borrower?.name || ""} ${item.equipment?.name || ""} ${item.equipment?.assetTag || ""}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="equipment-page">
            <div className="page-heading">
                <div>
                    <h1>Borrowings</h1>
                    <p>Track issued equipment and borrowing records.</p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => setShowModal(true)}
                >
                    <Plus size={18} />
                    Issue Equipment
                </button>
            </div>

            <div className="equipment-toolbar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search borrower or equipment..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <button
                    className="secondary-button"
                    onClick={fetchBorrowings}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {error && <p className="error-message">{error}</p>}

            {loading ? (
                <p>Loading borrowing records...</p>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Borrower</th>
                                <th>Equipment</th>
                                <th>Quantity</th>
                                <th>Returned</th>
                                <th>Borrow Date</th>
                                <th>Due Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredBorrowings.map((item) => (
                                <tr key={item._id}>
                                    <td>{item.borrower?.name || "Unknown"}</td>
                                    <td>{item.equipment?.name || "Unknown"}</td>
                                    <td>{item.quantity}</td>
                                    <td>{item.returnedQuantity}</td>
                                    <td>
                                        {new Date(item.borrowDate).toLocaleDateString()}
                                    </td>
                                    <td>
                                        {new Date(item.dueDate).toLocaleDateString()}
                                    </td>
                                    <td>
                                        <span
                                            className={`status-badge ${item.status.toLowerCase().replace(" ", "-")}`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>
                                    <td>
                                        {item.status !== "Returned" && (
                                            <button
                                                className="icon-button"
                                                title="Return equipment"
                                                onClick={() =>
                                                    setSelectedBorrowing(item)
                                                }
                                            >
                                                <RotateCcw size={16} />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}

                            {filteredBorrowings.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="empty-state">
                                        No borrowing records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <AddBorrowingModal
                    onClose={() => setShowModal(false)}
                    onSuccess={fetchBorrowings}
                />
            )}

            {selectedBorrowing && (
                <ReturnEquipmentModal
                    borrowing={selectedBorrowing}
                    onClose={() => setSelectedBorrowing(null)}
                    onSuccess={fetchBorrowings}
                />
            )}
        </div>
    );
};

export default Borrowings;
