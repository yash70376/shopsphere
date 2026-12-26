
import "./CategoryCard.css";

function CategoryCard({ category, onCategorySelect }) {
    return (
        <div
            className="category-card"
            onClick={function() {
                onCategorySelect(category.name);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={function(event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onCategorySelect(category.name);
                }
            }}
        >

            <div className="category-icon">
                {category.icon}
            </div>

            <h3>{category.name}</h3>

            <p>{category.count}</p>

            <span className="category-explore">
                Explore Collection →
            </span>

        </div>
    );
}

export default CategoryCard;
