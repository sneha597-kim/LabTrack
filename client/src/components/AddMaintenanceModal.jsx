
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import api from "../services/api";

const AddMaintenanceModal = ({ onClose, onSuccess }) => {
    const [equipment, setEquipment] = useState([]);
    const [formData, setFormData] = useState({
        equipment: "",
        issue: "",
        description: "",
        priority: "Medium"
    });
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchEquipment = async () => {
            try {
                const response = await api.get("/equipment");
                setEquipment(response.data.equipment || []);
            } catch (error) {
                setError("Unable to load equipment.");
            }
        };

        fetchEquipment();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await api.post("/maintenance", formData);
            onSuccess();
            onClose();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to report maintenance."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>Report Maintenance</h2>
                    <button type="button" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Equipment</label>
                        <select
                            name="equipment"
                            value={formData.equipment}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select equipment</option>

                            {equipment
                                .filter(item => !item.isRetired)
                                .map(item => (
                                    <option key={item._id} value={item._id}>
                                        {item.name} - {item.assetTag}
                                    </option>
                                ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Issue</label>
                        <input
                            type="text"
                            name="issue"
                            placeholder="e.g. Display not working"
                            value={formData.issue}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            placeholder="Describe the problem..."
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Priority</label>
                        <select
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>
                        </select>
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={submitting || equipment.length === 0}
                        >
                            {submitting ? "Reporting..." : "Report Issue"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddMaintenanceModal;
