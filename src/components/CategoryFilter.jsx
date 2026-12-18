export default function CategoryFilter({
  categories,
  isLoading,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <section
      aria-busy={isLoading}
      aria-labelledby="category-heading"
      className="category-section"
      id="categories"
    >
      <div className="category-heading">
        <h2 id="category-heading">Browse by topic</h2>
        <p>Choose a category to narrow the collection.</p>
      </div>
      {isLoading ? (
        <div aria-label="Loading topics" className="category-loading" role="status">
          <span className="visually-hidden">Loading topics</span>
          {Array.from({ length: 5 }, (_, index) => (
            <span className="category-skeleton" key={index} />
          ))}
        </div>
      ) : (
        <div className="category-list">
          {categories.map((category) => (
            <button
              aria-pressed={selectedCategory === category}
              className={`cdx-button cdx-button--weight-quiet category-button ${
                selectedCategory === category ? "category-button--selected" : ""
              }`}
              key={category}
              onClick={() => onSelectCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
