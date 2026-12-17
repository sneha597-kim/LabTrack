
import { useEffect, useState } from "react";
import api from "../services/api";
import { Search, RefreshCw, History as HistoryIcon } from "lucide-react";

const History = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");

    const fetchTransactions = async () => {
        try {
            const response = await api.get("/transactions");
            setTransactions(response.data.transactions || []);
            setError("");
        } catch (error) {
            setError("Unable to load transaction history.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const filteredTransactions = transactions.filter((item) =>
        `${item.type} ${item.description} ${item.performedBy?.name || ""} ${item.equipment?.name || ""}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="equipment-page">

            <div className="page-heading">
                <div>
                    <h1>Transaction History</h1>
                    <p>Track all laboratory equipment activities.</p>
                </div>
            </div>

            <div className="equipment-toolbar">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search transactions..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <button
                    className="secondary-button"
                    onClick={fetchTransactions}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {error && <p className="error-message">{error}</p>}

            {loading ? (
                <p>Loading transaction history...</p>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Activity</th>
                                <th>Description</th>
                                <th>Equipment</th>
                                <th>Performed By</th>
                                <th>Quantity</th>
                                <th>Date & Time</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredTransactions.map((item) => (
                                <tr key={item._id}>
                                    <td>
                                        <span className="status-badge">
                                            {item.type}
                                        </span>
                                    </td>

                                    <td>{item.description}</td>

                                    <td>
                                        {item.equipment?.name || "—"}
                                    </td>

                                    <td>
                                        {item.performedBy?.name || "Unknown"}
                                    </td>

                                    <td>{item.quantity || "—"}</td>

                                    <td>
                                        {new Date(item.createdAt).toLocaleString()}
                                    </td>
                                </tr>
                            ))}

                            {filteredTransactions.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="empty-state">
                                        No transactions found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

        </div>
    );
};

export default History;
