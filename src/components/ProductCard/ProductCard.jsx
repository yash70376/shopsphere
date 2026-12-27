
import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product, onProductSelect }) {
    return (
        <div className="product-card">
            <Link
                to={`/product-details/${product.id}`}
                className="product-details-link"
            >
                <div className="product-image">
                    <img
                        src={product.image}
                        alt={product.name}
                    />
                </div>
            </Link>

            <div className="product-info">
                <p className="product-category">
                    {product.category}
                </p>

                <Link
                    to={`/product-details/${product.id}`}
                    className="product-title-link"
                >
                    <h3>{product.name}</h3>
                </Link>

                <p className="product-description">
                    {product.description}
                </p>

                <div className="product-bottom">
                    <div className="product-prices">
                        <span className="product-price">
                            ₹{product.price.toLocaleString("en-IN", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}
                        </span>

                        <span className="original-price">
                            ₹{product.originalPrice.toLocaleString("en-IN", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}
                        </span>
                    </div>

                    <button onClick={() => onProductSelect(product)}>
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;
