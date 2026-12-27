
import { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (email.trim() === "") {
            setError("Email is required");
            setSuccessMessage("");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Enter a valid email address");
            setSuccessMessage("");
            return;
        }

        setError("");
        setSuccessMessage(
            "Email is valid. Password reset will be connected with the backend later."
        );
    }

    return (
        <main className="forgot-password-page">
            <div className="forgot-password-card">
                <div className="forgot-password-header">
                    <h1>Forgot Password?</h1>
                    <p>Enter your email to reset your password</p>
                </div>

                <form
                    className="forgot-password-form"
                    onSubmit={handleSubmit}
                >
                    <div className="form-group">
                        <label htmlFor="forgot-email">Email</label>
                        <input
                            id="forgot-email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value);
                                setError("");
                                setSuccessMessage("");
                            }}
                        />

                        {error && (
                            <p className="forgot-error">{error}</p>
                        )}
                    </div>

                    <button type="submit">Send Reset Link</button>

                    {successMessage && (
                        <p className="forgot-success" role="status">
                            {successMessage}
                        </p>
                    )}
                </form>

                <div className="reset-page-link">
                    <Link to="/reset-password">
                        Go to Reset Password
                    </Link>
                </div>

                <div className="back-to-login">
                    <Link to="/login">← Back to Login</Link>
                </div>
            </div>
        </main>
    );
}

export default ForgotPassword;
