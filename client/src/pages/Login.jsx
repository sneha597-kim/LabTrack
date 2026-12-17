
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FlaskConical, LockKeyhole, Mail, ShieldCheck } from "lucide-react";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await login(email, password);
            navigate("/");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-brand-panel">
                <div className="login-brand">
                    <div className="login-logo">
                        <FlaskConical size={30} />
                    </div>
                    <span>LabTrack</span>
                </div>

                <div className="login-brand-content">
                    <span className="login-eyebrow">
                        LABORATORY MANAGEMENT
                    </span>

                    <h1>
                        Manage your laboratory.
                        <br />
                        <span>Smarter and simpler.</span>
                    </h1>

                    <p>
                        A centralized platform to manage laboratory
                        equipment, track borrowings, monitor maintenance
                        and maintain accurate records.
                    </p>

                    <div className="login-feature">
                        <ShieldCheck size={20} />
                        <span>Secure access for authorized personnel</span>
                    </div>
                </div>

                <p className="login-brand-footer">
                    Laboratory Asset Management System
                </p>
            </div>

            <div className="login-form-panel">
                <div className="login-form-wrapper">
                    <div className="login-mobile-brand">
                        <FlaskConical size={28} />
                        <span>LabTrack</span>
                    </div>

                    <span className="login-welcome">WELCOME BACK</span>
                    <h2>Sign in to your account</h2>
                    <p className="login-description">
                        Enter your credentials to access LabTrack.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div className="login-input-group">
                            <label>Email Address</label>
                            <div className="login-input-wrapper">
                                <Mail size={18} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="login-input-group">
                            <label>Password</label>
                            <div className="login-input-wrapper">
                                <LockKeyhole size={18} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="login-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="login-submit"
                            disabled={submitting}
                        >
                            {submitting ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    <div className="login-security">
                        <LockKeyhole size={15} />
                        <span>Secure login · Authorized personnel only</span>
                    </div>

                    <p className="login-registration-note">
                        Need an account? Contact your laboratory administrator.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
