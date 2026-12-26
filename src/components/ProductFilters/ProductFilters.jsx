import "./ProductFilters.css";

function ProductFilters({
    selectedCategory,
    setSelectedCategory,
    sortOption,
    setSortOption
}) {
    return (
        <div className="product-filters">

            <div className="filter-group">
                <label htmlFor="category-filter">Category</label>

                <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={function(event) {
                        setSelectedCategory(event.target.value);
                    }}
                >
                    <option value="All Categories">All Categories</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Home">Home</option>
                    <option value="Accessories">Accessories</option>
                </select>
            </div>

            <div className="filter-group">
                <label htmlFor="sort-filter">Sort By</label>

                <select
                    id="sort-filter"
                    value={sortOption}
                    onChange={function(event) {
                        setSortOption(event.target.value);
                    }}
                >
                    <option value="Featured">Featured</option>

                    <option value="Price: Low to High">
                        Price: Low to High
                    </option>

                    <option value="Price: High to Low">
                        Price: High to Low
                    </option>

                    <option value="Rating" disabled>
                        Rating (Not Available)
                    </option>
                </select>
            </div>

        </div>
    );
}

export default ProductFilters;