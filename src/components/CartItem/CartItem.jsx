
import "./CartItem.css";
import { useCart } from "../../context/CartContext";

function CartItem({ item }) {
    const { removeFromCart, updateCartQuantity } = useCart();

    function decreaseQuantity() {
        updateCartQuantity(item.id, item.quantity - 1);
    }

    function increaseQuantity() {
        updateCartQuantity(item.id, item.quantity + 1);
    }

    const itemSubtotal = item.price * item.quantity;

    return (
        <div className="cart-item">
            <div className="cart-item-image">
                <img
                    src={item.image}
                    alt={item.name}
                />
            </div>

            <div className="cart-item-info">
                <h3>{item.name}</h3>

                <p className="cart-item-category">
                    {item.category}
                </p>

                <p className="cart-item-price">
                    ₹{item.price.toFixed(2)}
                </p>

                <p className="cart-item-subtotal">
                    Subtotal: ₹{itemSubtotal.toFixed(2)}
                </p>

                <div className="cart-item-actions">
                    <div className="cart-quantity">
                        <button
                            onClick={decreaseQuantity}
                            disabled={item.quantity <= 1}
                        >
                            −
                        </button>

                        <span>{item.quantity}</span>

                        <button onClick={increaseQuantity}>
                            +
                        </button>
                    </div>

                    <button
                        className="remove-button"
                        onClick={function () {
                            removeFromCart(item.id);
                        }}
                    >
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CartItem;
