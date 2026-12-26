
import { useContext } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

function Navbar() {
    const { user, isLoggedIn, logout } = useContext(AuthContext);
    const { cartCount } = useCart();

    return (
        <nav className="navbar">
            <div className="logo">
                <Link to="/">ShopSphere</Link>
            </div>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/">Shop</Link>
                <Link to="/">Categories</Link>
                <Link to="/my-orders">My Orders</Link>
                <Link to="/profile">My Profile</Link>
                <Link to="/cart">Cart</Link>
            </div>

            <div className="nav-icons">
                <span>🔍</span>

                {isLoggedIn ? (
                    <>
                        <Link to="/profile">
                            👤 {user.name}
                        </Link>

                        <button onClick={logout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Sign Up</Link>
                    </>
                )}

                <Link to="/cart">
                    🛒 Cart ({cartCount})
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
