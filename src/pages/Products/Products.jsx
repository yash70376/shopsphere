
import { useCallback, useEffect, useMemo, useState } from "react";

import "./Products.css";

import SearchBar from "../../components/SearchBar/SearchBar";
import ProductFilters from "../../components/ProductFilters/ProductFilters";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import Pagination from "../../components/Pagination/Pagination";
import CategorySection from "../../components/CategorySection/CategorySection";

import { useCart } from "../../context/CartContext";
import productsData from "../../data/products";

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Categories");
    const [sortOption, setSortOption] = useState("Featured");

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 4;

    const { addToCart } = useCart();

    // Load products from shared data file
    useEffect(function () {
        console.log("Products page loaded");

        const timer = setTimeout(function () {
            setProducts(productsData);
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

    // Category change and pagination reset
    function handleCategorySelect(categoryName) {
        setSelectedCategory(categoryName);
        setCurrentPage(1);
    }

    // Search change and pagination reset
    function handleSearchChange(value) {
        setSearch(value);
        setCurrentPage(1);
    }

    // Sorting change and pagination reset
    function handleSortChange(value) {
        setSortOption(value);
        setCurrentPage(1);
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
                setSearch={handleSearchChange}
            />

            {/* Category and Sorting Filters */}
            <ProductFilters
                selectedCategory={selectedCategory}
                setSelectedCategory={handleCategorySelect}
                sortOption={sortOption}
                setSortOption={handleSortChange}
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
