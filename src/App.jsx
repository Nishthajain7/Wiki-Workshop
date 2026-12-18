import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import SearchBar from "./components/SearchBar.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import ArticleList from "./components/ArticleList.jsx";
import ArticleModal from "./components/ArticleModal.jsx";

export default function App() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All categories");
  const [bookmarkedIds, setBookmarkedIds] = useState(() => new Set());
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    let isCurrent = true;

    setIsLoading(true);
    setLoadError(false);
    import("./data/articles.js")
      .then(({ articles: loadedArticles }) => {
        if (isCurrent) {
          setArticles(loadedArticles);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isCurrent) {
          setLoadError(true);
          setIsLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [loadAttempt]);

  const categories = useMemo(
    () => ["All categories", ...new Set(articles.map((article) => article.category))],
    [articles],
  );

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All categories" || article.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        `${article.title} ${article.description}`.toLocaleLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [articles, query, selectedCategory]);

  function toggleBookmark(articleId) {
    setBookmarkedIds((currentIds) => {
      const nextIds = new Set(currentIds);
      if (nextIds.has(articleId)) nextIds.delete(articleId);
      else nextIds.add(articleId);
      return nextIds;
    });
  }

  return (
    <div className="app-shell" id="home">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main className="main-content" id="main-content">
        <section aria-labelledby="page-title" className="hero">
          <div className="hero-copy">
            <p className="hero-kicker">A directory of ideas</p>
            <h1 id="page-title">Curiosity starts with a good article.</h1>
            <p className="hero-description">
              Explore knowledge across science, culture, history, and more.
            </p>
          </div>
          <SearchBar query={query} onQueryChange={setQuery} />
        </section>

        <CategoryFilter
          categories={categories}
          isLoading={isLoading}
          onSelectCategory={setSelectedCategory}
          selectedCategory={selectedCategory}
        />

        <section aria-labelledby="articles-heading" className="listing-section" id="articles">
          <div className="listing-heading">
            <div>
              <p className="section-eyebrow">The collection</p>
              <h2 id="articles-heading">Explore articles</h2>
            </div>
            <p aria-live="polite" className="result-count">
              {isLoading
                ? "Loading articles…"
                : `Showing ${filteredArticles.length} of ${articles.length} articles`}
            </p>
          </div>
          <ArticleList
            articles={filteredArticles}
            bookmarkedIds={bookmarkedIds}
            isLoading={isLoading}
            loadError={loadError}
            onOpenArticle={setActiveArticle}
            onRetry={() => setLoadAttempt((attempt) => attempt + 1)}
            onToggleBookmark={toggleBookmark}
          />
        </section>
      </main>

      <footer className="site-footer" id="about">
        <div className="footer-content">
          <p className="footer-brand">Article Explorer</p>
          <p>A small directory for a world of knowledge.</p>
        </div>
      </footer>

      <ArticleModal
        article={activeArticle}
        isBookmarked={activeArticle ? bookmarkedIds.has(activeArticle.id) : false}
        onClose={() => setActiveArticle(null)}
        onToggleBookmark={toggleBookmark}
      />
    </div>
  );
}
