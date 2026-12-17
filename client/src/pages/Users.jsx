
import { useEffect, useState } from "react";
import api from "../services/api";
import { Search, RefreshCw, Plus } from "lucide-react";
import AddUserModal from "../components/AddUserModal";

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);

    const fetchUsers = async () => {
        try {
            const response = await api.get("/users");
            setUsers(response.data.users || []);
            setError("");
        } catch (error) {
            setError("Unable to load users.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = users.filter((user) =>
        `${user.name} ${user.email} ${user.role}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="equipment-page">

            <div className="page-heading">
                <div>
                    <h1>User Management</h1>
                    <p>Manage laboratory administrators and assistants.</p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => setShowModal(true)}
                >
                    <Plus size={18} />
                    Add User
                </button>
            </div>

            <div className="equipment-toolbar">
                <div className="search-box">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search by name, email or role..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <button
                    className="secondary-button"
                    onClick={fetchUsers}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {error && <p className="error-message">{error}</p>}

            {loading ? (
                <p>Loading users...</p>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Account Status</th>
                                <th>Joined Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user._id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>

                                    <td>
                                        <span className="status-badge">
                                            {user.role}
                                        </span>
                                    </td>

                                    <td>
                                        <span className={`status-badge ${user.isActive ? "available" : "retired"}`}>
                                            {user.isActive ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}

                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="empty-state">
                                        No users found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <AddUserModal
                    onClose={() => setShowModal(false)}
                    onSuccess={fetchUsers}
                />
            )}

        </div>
    );
};

export default Users;
