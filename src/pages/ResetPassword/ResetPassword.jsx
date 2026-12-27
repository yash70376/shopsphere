
import { useState } from "react";
import { Link } from "react-router-dom";
import "./ResetPassword.css";

function ResetPassword() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            setSuccessMessage("");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            setSuccessMessage("");
            return;
        }

        setError("");
        setSuccessMessage(
            "Password is valid. Actual password reset will be connected with the backend later."
        );
    }

    return (
        <main className="reset-password-page">
            <div className="reset-password-card">
                <div className="reset-password-header">
                    <h1>Reset Password</h1>
                    <p>Create a new password for your account</p>
                </div>

                <form
                    className="reset-password-form"
                    onSubmit={handleSubmit}
                >
                    <div className="form-group">
                        <label htmlFor="new-password">New Password</label>
                        <input
                            id="new-password"
                            type="password"
                            placeholder="Enter your new password"
                            value={password}
                            onChange={(event) => {
                                setPassword(event.target.value);
                                setError("");
                                setSuccessMessage("");
                            }}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirm-password">
                            Confirm Password
                        </label>
                        <input
                            id="confirm-password"
                            type="password"
                            placeholder="Confirm your new password"
                            value={confirmPassword}
                            onChange={(event) => {
                                setConfirmPassword(event.target.value);
                                setError("");
                                setSuccessMessage("");
                            }}
                        />
                    </div>

                    {error && (
                        <p className="reset-error">{error}</p>
                    )}

                    <button type="submit">Reset Password</button>

                    {successMessage && (
                        <p className="reset-success" role="status">
                            {successMessage}
                        </p>
                    )}
                </form>

                <div className="back-to-login">
                    <Link to="/login">← Back to Login</Link>
                </div>
            </div>
        </main>
    );
}

export default ResetPassword;
    