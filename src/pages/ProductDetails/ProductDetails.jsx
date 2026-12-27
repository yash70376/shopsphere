import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import "./ProductDetails.css";

import ProductCard from "../../components/ProductCard/ProductCard";
import { useCart } from "../../context/CartContext";
import productsData from "../../data/products";

function ProductDetails() {
    const { id } = useParams();

    const [quantity, setQuantity] = useState(1);
    const [isFavorite, setIsFavorite] = useState(false);
    const [cartMessage, setCartMessage] = useState("");

    const { addToCart } = useCart();

    // URL ki ID se selected product find karna
    const product = productsData.find(function (item) {
        return item.id === id;
    });

    // Product change hone par old state reset karna
    useEffect(function () {
        setQuantity(1);
        setIsFavorite(false);
        setCartMessage("");
    }, [id]);

    // Product na mile toh message show karna
    if (!product) {
        return (
            <main className="product-details-page">
                <h1>Product Not Found</h1>
                <p>The product you are looking for does not exist.</p>
            </main>
        );
    }

    // Baaki products ko related products banana
    const relatedProducts = productsData.filter(function (item) {
        return item.id !== product.id;
    });

    // Selected quantity ke saath cart mein add karna
    function handleAddToCart() {
        addToCart(product, quantity);
        setCartMessage("Product added to cart!");
    }

    function increaseQuantity() {
        if (product.stock === undefined || quantity < product.stock) {
            setQuantity(function (previousQuantity) {
                return previousQuantity + 1;
            });
        }
    }

    function decreaseQuantity() {
        if (quantity > 1) {
            setQuantity(function (previousQuantity) {
                return previousQuantity - 1;
            });
        }
    }

    return (
        <main className="product-details-page">
            <section className="product-details">
                <div className="product-details-image">
                    <img
                        src={product.image}
                        alt={product.name}
                    />
                </div>

                <div className="product-details-info">
                    <p className="details-category">
                        {product.category}
                    </p>

                    <h1>{product.name}</h1>

                    {product.rating !== undefined && (
                        <div className="details-rating">
                            ⭐ {product.rating}
                            <span>{product.reviews} Reviews</span>
                        </div>
                    )}

                    <div className="details-price">
                        <span className="current-price">
                            ₹{product.price.toFixed(2)}
                        </span>

                        <span className="old-price">
                            ₹{product.originalPrice.toFixed(2)}
                        </span>
                    </div>

                    <p className="details-description">
                        {product.description}
                    </p>

                    {product.stock !== undefined && (
                        <p className="details-stock">
                            Stock:
                            <strong>
                                {product.stock} available
                            </strong>
                        </p>
                    )}

                    {product.stock !== undefined && product.stock < 5 && product.stock > 0 && (
                        <p className="low-stock-warning">
                            Only {product.stock} left!
                        </p>
                    )}

                    {product.stock === 0 ? (
                        <>
                            <p className="out-of-stock">
                                Out of Stock
                            </p>

                            <button disabled>
                                Out of Stock
                            </button>
                        </>
                    ) : (
                        <>
                            <div className="details-quantity">
                                <span>Quantity</span>

                                <div className="quantity-box">
                                    <button onClick={decreaseQuantity}>
                                        −
                                    </button>

                                    <span>{quantity}</span>

                                    <button
                                        onClick={increaseQuantity}
                                        disabled={
                                            product.stock !== undefined &&
                                            quantity >= product.stock
                                        }
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <button
                                onClick={function () {
                                    setIsFavorite(function (previousFavorite) {
                                        return !previousFavorite;
                                    });
                                }}
                            >
                                {isFavorite
                                    ? "❤️ Remove Favorite"
                                    : "♡ Add to Favorite"}
                            </button>

                            <button
                                className="add-cart-button"
                                onClick={handleAddToCart}
                            >
                                Add to Cart
                            </button>

                            {cartMessage && (
                                <p className="cart-message" role="status">
                                    {cartMessage}
                                </p>
                            )}
                        </>
                    )}
                </div>
            </section>

            <section className="related-products">
                <div className="related-header">
                    <h2>Related Products</h2>

                    <p>
                        You may also like these products
                    </p>
                </div>

                <div className="related-grid">
                    {relatedProducts.map(function (relatedProduct) {
                        return (
                            <ProductCard
                                key={relatedProduct.id}
                                product={relatedProduct}
                                onProductSelect={function (selectedProduct) {
                                    addToCart(selectedProduct, 1);
                                }}
                            />
                        );
                    })}
                </div>
            </section>
        </main>
    );
}

export default ProductDetails;