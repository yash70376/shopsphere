
import "./Cart.css";
import { Link } from "react-router-dom";

import CartItem from "../../components/CartItem/CartItem";
import { useCart } from "../../context/CartContext";

function Cart() {
    const { cartItems } = useCart();

    const totalItems = cartItems.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);

    const grandTotal = cartItems.reduce(function (total, item) {
        return total + item.price * item.quantity;
    }, 0);

    return (
        <main className="cart-page">
            <div className="cart-header">
                <h1>Your Cart</h1>
                <p>Review your selected products</p>
            </div>

            <div className="cart-content">
                <section className="cart-items-section">
                    <h2>Cart Items</h2>

                    {cartItems.length === 0 ? (
                        <p>Your cart is empty.</p>
                    ) : (
                        cartItems.map(function (item) {
                            return (
                                <CartItem
                                    key={item.id}
                                    item={item}
                                />
                            );
                        })
                    )}
                </section>

                <aside className="order-summary">
                    <h2>Order Summary</h2>

                    <p>Total items: {totalItems}</p>

                    <p>
                        Grand Total: ₹{grandTotal.toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        })}
                    </p>
                </aside>

                {cartItems.length > 0 && (
                    <Link to="/checkout">
                        Proceed to Checkout
                    </Link>
                )}
            </div>
        </main>
    );
}

export default Cart;
