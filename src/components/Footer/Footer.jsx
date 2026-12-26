
import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-column">
                    <h2>ShopSphere</h2>
                    <p>
                        Discover quality products at great prices.
                    </p>
                </div>

                <div className="footer-column">
                    <h3>Shop</h3>
                    <Link to="/">All Products</Link>
                    <Link to="/">Categories</Link>
                    <Link to="/">Featured</Link>
                </div>

                <div className="footer-column">
                    <h3>Account</h3>
                    <Link to="/login">Login</Link>
                    <Link to="/signup">Signup</Link>
                    <Link to="/profile">My Profile</Link>
                    <Link to="/my-orders">My Orders</Link>
                </div>

                <div className="footer-column">
                    <h3>Support</h3>
                    <a href="#">Contact Us</a>
                    <a href="#">About Us</a>
                    <a href="#">Help</a>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 ShopSphere. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;
