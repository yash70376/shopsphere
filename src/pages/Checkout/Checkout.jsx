
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import "./Checkout.css";

function Checkout() {
    const { cartItems } = useCart();

    const [orderMessage, setOrderMessage] = useState("");

    const subtotal = cartItems.reduce(function (total, item) {
        return total + item.price * item.quantity;
    }, 0);

    const shipping = cartItems.length > 0 ? 10 : 0;

    const grandTotal = subtotal + shipping;

    function handlePlaceOrder(event) {
        event.preventDefault();

        if (cartItems.length === 0) {
            setOrderMessage("Your cart is empty. Please add products first.");
            return;
        }

        setOrderMessage(
            "Order details validated successfully. Actual order placement will be connected with the backend later."
        );
    }

    return (
        <main className="checkout-page">

            <div className="checkout-header">
                <h1>Checkout</h1>
                <p>Complete your purchase</p>
            </div>

            <form onSubmit={handlePlaceOrder}>
                <div className="checkout-content">

                    {/* Shipping Information */}

                    <section className="shipping-section">

                        <h2>Shipping Information</h2>

                        <div className="form-row">

                            <div className="form-group">
                                <label htmlFor="full-name">Full Name</label>
                                <input
                                    id="full-name"
                                    type="text"
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">Phone</label>
                            <input
                                id="phone"
                                type="tel"
                                placeholder="Enter your phone number"
                                pattern="[0-9]{10}"
                                title="Enter a valid 10-digit phone number"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="address">Address</label>
                            <input
                                id="address"
                                type="text"
                                placeholder="Enter your address"
                                required
                            />
                        </div>

                        <div className="form-row">

                            <div className="form-group">
                                <label htmlFor="city">City</label>
                                <input
                                    id="city"
                                    type="text"
                                    placeholder="Enter your city"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="state">State</label>
                                <input
                                    id="state"
                                    type="text"
                                    placeholder="Enter your state"
                                    required
                                />
                            </div>

                        </div>

                        <div className="form-group">
                            <label htmlFor="zip-code">ZIP Code</label>
                            <input
                                id="zip-code"
                                type="text"
                                placeholder="Enter ZIP code"
                                pattern="[0-9]{6}"
                                title="Enter a valid 6-digit ZIP code"
                                required
                            />
                        </div>

                    </section>

                    {/* Order Summary */}

                    <aside className="order-summary">

                        <h2>Order Summary</h2>

                        <div className="checkout-products">

                            {cartItems.map(function (item) {
                                return (
                                    <div
                                        className="checkout-product"
                                        key={item.id}
                                    >
                                        <div>
                                            <h3>{item.name}</h3>
                                            <p>Quantity: {item.quantity}</p>
                                        </div>

                                        <span>
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </span>
                                    </div>
                                );
                            })}

                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>

                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>${shipping.toFixed(2)}</span>
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-total">
                            <span>Total</span>
                            <span>${grandTotal.toFixed(2)}</span>
                        </div>

                        <button
                            className="place-order-button"
                            type="submit"
                            disabled={cartItems.length === 0}
                        >
                            Place Order
                        </button>

                        {orderMessage && (
                            <p role="status">{orderMessage}</p>
                        )}

                    </aside>

                </div>
            </form>

        </main>
    );
}

export default Checkout;
