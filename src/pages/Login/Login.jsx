
import { useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Login.css";
import AuthContext from "../../context/AuthContext";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});

    const { login } = useContext(AuthContext);

    const navigate = useNavigate();
    const location = useLocation();

    function handleEmailChange(event) {
        setEmail(event.target.value);
    }

    function handlePasswordChange(event) {
        setPassword(event.target.value);
    }

    function validateForm() {
        let newErrors = {};

        if (email.trim() === "") {
            newErrors.email = "Email is required";
        }

        if (password.trim() === "") {
            newErrors.password = "Password is required";
        }

        if (email !== "" && !email.includes("@")) {
            newErrors.email = "Enter a valid email";
        }

        if (password !== "" && password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        return newErrors;
    }

    function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = validateForm();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            login();

            const redirectPath = location.state?.from?.pathname || "/";
            navigate(redirectPath);
        }
    }

    return (
        <main className="login-page">
            <div className="login-container">
                <h1>Login</h1>
                <p>Welcome back to ShopSphere</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={handleEmailChange}
                        />

                        {errors.email && (
                            <p className="form-error">{errors.email}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={handlePasswordChange}
                        />

                        {errors.password && (
                            <p className="form-error">{errors.password}</p>
                        )}
                    </div>

                    <div className="login-extra-links">
                        <Link to="/forgot-password">Forgot Password?</Link>
                    </div>

                    <button type="submit">Login</button>
                </form>

                <div className="login-extra-links">
                    <p>
                        Don't have an account? <Link to="/signup">Sign Up</Link>
                    </p>
                </div>
            </div>
        </main>
    );
}

export default Login;
