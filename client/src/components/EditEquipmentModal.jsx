
import { useState } from "react";
import { X } from "lucide-react";
import api from "../services/api";

const EditEquipmentModal = ({ equipment, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        name: equipment.name,
        assetTag: equipment.assetTag,
        category: equipment.category,
        description: equipment.description || "",
        location: equipment.location,
        totalQuantity: equipment.totalQuantity
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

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
            await api.put(`/equipment/${equipment._id}`, {
                ...formData,
                totalQuantity: Number(formData.totalQuantity)
            });

            onSuccess();
            onClose();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to update equipment."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>Edit Equipment</h2>
                    <button type="button" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {[
                        { name: "name", label: "Equipment Name" },
                        { name: "assetTag", label: "Asset Tag" },
                        { name: "category", label: "Category" },
                        { name: "location", label: "Location" }
                    ].map((field) => (
                        <div className="form-group" key={field.name}>
                            <label>{field.label}</label>
                            <input
                                name={field.name}
                                value={formData[field.name]}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    ))}

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Total Quantity</label>
                        <input
                            type="number"
                            name="totalQuantity"
                            min="1"
                            step="1"
                            value={formData.totalQuantity}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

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
                            disabled={submitting}
                        >
                            {submitting ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditEquipmentModal;
