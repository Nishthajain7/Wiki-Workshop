export default function SearchBar({ query, onQueryChange }) {
  return (
    <form
      aria-label="Search articles"
      className="search-form"
      onSubmit={(event) => event.preventDefault()}
      role="search"
    >
      <label className="visually-hidden" htmlFor="article-search">
        Search articles
      </label>
      <div className="cdx-search-input cdx-search-input--has-end-button">
        <div className="cdx-search-input__input-wrapper">
          <div className="cdx-text-input cdx-text-input--has-start-icon">
            <input
              autoComplete="off"
              className="cdx-text-input__input"
              id="article-search"
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search by title or description"
              type="search"
              value={query}
            />
          </div>
        </div>
        <button
          className="cdx-button cdx-button--action-progressive cdx-button--weight-primary cdx-search-input__end-button"
          type="submit"
        >
          Search
        </button>
      </div>
    </form>
  );
}
