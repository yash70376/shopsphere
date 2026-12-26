import { useCallback, useEffect, useMemo, useState } from "react";

import "./Products.css";

import SearchBar from "../../components/SearchBar/SearchBar";
import ProductFilters from "../../components/ProductFilters/ProductFilters";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import Pagination from "../../components/Pagination/Pagination";
import CategorySection from "../../components/CategorySection/CategorySection";

import { useCart } from "../../context/CartContext";

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Categories");
    const [sortOption, setSortOption] = useState("Featured");

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 4;

    const { addToCart } = useCart();

    useEffect(function () {
        console.log("Products page loaded");

        const timer = setTimeout(function () {
            const productData = [
                {
                    id: "p1",
                    name: "SonicPro Wireless Headphones",
                    category: "Electronics",
                    price: 199.99,
                    originalPrice: 249.99,
                    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
                    description: "Experience immersive active noise cancellation with ultra-soft memory foam earcups."
                },
                {
                    id: "p2",
                    name: "Aura Smartwatch Series 5",
                    category: "Accessories",
                    price: 149.50,
                    originalPrice: 179.99,
                    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
                    description: "Track health metrics, heart rate, sleep quality, and GPS workouts."
                },
                {
                    id: "p3",
                    name: "Minimalist Leather Sneakers",
                    category: "Fashion",
                    price: 89.99,
                    originalPrice: 110.00,
                    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
                    description: "Premium leather sneakers with ergonomic cushioned soles."
                },
                {
                    id: "p4",
                    name: "Ergonomic Wooden Desk Lamp",
                    category: "Home",
                    price: 59.99,
                    originalPrice: 75.00,
                    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
                    description: "Sleek architectural LED desk lamp with adjustable color temperature."
                },
                {
                    id: "p5",
                    name: "Premium Travel Backpack",
                    category: "Accessories",
                    price: 79.99,
                    originalPrice: 99.99,
                    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
                    description: "A spacious and stylish backpack for everyday use and travel."
                },
                {
                    id: "p6",
                    name: "Classic Analog Watch",
                    category: "Accessories",
                    price: 119.99,
                    originalPrice: 149.99,
                    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
                    description: "A timeless analog watch with a premium and elegant design."
                },
                {
                    id: "p7",
                    name: "Modern Living Room Chair",
                    category: "Home",
                    price: 229.99,
                    originalPrice: 279.99,
                    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600",
                    description: "A comfortable modern chair designed for stylish living spaces."
                },
                {
                    id: "p8",
                    name: "Wireless Bluetooth Speaker",
                    category: "Electronics",
                    price: 69.99,
                    originalPrice: 89.99,
                    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
                    description: "Enjoy clear sound and powerful bass with this portable speaker."
                }
            ];

            setProducts(productData);
            setLoading(false);
        }, 1500);

        return function () {
            clearTimeout(timer);
        };
    }, []);

    const handleProductSelect = useCallback(function (product) {
        addToCart(product, 1);
        console.log("Selected product:", product.name);
    }, [addToCart]);
   function handleCategorySelect(categoryName) {
    setSelectedCategory(categoryName);
}

    // Search and category filtering
    const filteredProducts = useMemo(function () {
        return products.filter(function (product) {

            const matchesSearch = product.name
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory =
                selectedCategory === "All Categories" ||
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [products, search, selectedCategory]);

    // Sorting
    const sortedProducts = useMemo(function () {
        const productsToSort = [...filteredProducts];

        if (sortOption === "Price: Low to High") {
            productsToSort.sort(function (a, b) {
                return a.price - b.price;
            });
        }

        if (sortOption === "Price: High to Low") {
            productsToSort.sort(function (a, b) {
                return b.price - a.price;
            });
        }

        return productsToSort;
    }, [filteredProducts, sortOption]);

    // Reset pagination when filters or sorting change
    useEffect(function () {
        setCurrentPage(1);
    }, [search, selectedCategory, sortOption]);

    // Calculate total pages
    const totalPages = Math.ceil(
        sortedProducts.length / productsPerPage
    );

    // Calculate starting and ending positions
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;

    // Get products for current page
    const currentProducts = sortedProducts.slice(
        startIndex,
        endIndex
    );

    // Change page
    function handlePageChange(pageNumber) {
        if (pageNumber < 1 || pageNumber > totalPages) {
            return;
        }

        setCurrentPage(pageNumber);
    }

    if (loading) {
        return (
            <main className="products-page">
                <h1>Loading products...</h1>
            </main>
        );
    }

    if (error) {
        return (
            <main className="products-page">
                <h1>{error}</h1>
            </main>
        );
    }

    if (products.length === 0) {
        return (
            <main className="products-page">
                <h1>No products found</h1>
                <p>There are currently no products available.</p>
            </main>
        );
    }

    return (
        <main className="products-page">

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <span className="hero-tag">
                        WELCOME TO SHOPSPHERE
                    </span>

                    <h1>
                        Discover Products
                        <span> You'll Love.</span>
                    </h1>

                    <p>
                        Explore quality products, discover new trends
                        and find everything you need in one place.
                    </p>

                    <a href="#all-products" className="hero-button">
                        Explore Collection →
                    </a>
                </div>

                <div className="hero-highlight">
                    <span>YOUR STYLE</span>
                    <h2>YOUR CHOICE.</h2>
                    <p>Shop smarter. Live better.</p>
                </div>
            </section>

            {/* Category Section */}
            <CategorySection
                onCategorySelect={handleCategorySelect}
            />

            <div className="products-page-header">
                <h1>Our Products</h1>
                <p>Explore our complete collection</p>
            </div>

            {/* Search */}
            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            {/* Category and Sorting Filters */}
            <ProductFilters
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                sortOption={sortOption}
                setSortOption={setSortOption}
            />

            {/* Current Page Products */}
            {currentProducts.length > 0 ? (
                <ProductGrid
                    products={currentProducts}
                    onProductSelect={handleProductSelect}
                />
            ) : (
                <div className="no-products-message">
                    <h2>No matching products found</h2>
                    <p>Try another search or category.</p>
                </div>
            )}

            {/* Pagination */}
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />

        </main>
    );
}

export default Products;