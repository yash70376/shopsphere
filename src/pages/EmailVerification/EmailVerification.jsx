import { useState } from "react";
import { Link } from "react-router-dom";
import "./EmailVerification.css";

function EmailVerification() {
    const [message, setMessage] = useState("");
    const [isResending, setIsResending] = useState(false);

    function handleResendEmail() {
        if (isResending) return;

        setIsResending(true);

        setMessage(
            "Verification email request received. Actual email sending will be connected with the backend later."
        );

        setTimeout(() => {
            setIsResending(false);
        }, 30000);
    }

    return (
        <main className="email-verification-page">
            <div className="email-verification-card">
                <div className="email-verification-header">
                    <div className="email-icon">
                        ✉️
                    </div>

                    <h1>Email Verification</h1>

                    <p>
                        We've sent a verification link to your email address.
                    </p>
                </div>

                <div className="verification-message">
                    <p>
                        Please check your inbox and click the
                        verification link to verify your account.
                    </p>
                </div>

                <button
                    className="resend-button"
                    onClick={handleResendEmail}
                    disabled={isResending}
                >
                    {isResending ? "Please Wait..." : "Resend Email"}
                </button>

                {message && (
                    <p role="status">{message}</p>
                )}

                <div className="back-to-login">
                    <Link to="/login">← Back to Login</Link>
                </div>
            </div>
        </main>
    );
}

export default EmailVerification;