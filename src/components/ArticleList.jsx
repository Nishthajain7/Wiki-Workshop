import { BookOpen, RotateCw, SearchX } from "lucide-react";
import ArticleCard from "./ArticleCard.jsx";

function ArticleSkeleton() {
  return (
    <div aria-hidden="true" className="article-skeleton">
      <div className="skeleton-line skeleton-line--short" />
      <div className="skeleton-line skeleton-line--title" />
      <div className="skeleton-line" />
      <div className="skeleton-line" />
      <div className="skeleton-line skeleton-line--medium" />
      <div className="skeleton-footer">
        <div className="skeleton-line skeleton-line--small" />
        <div className="skeleton-button" />
      </div>
    </div>
  );
}

export default function ArticleList({
  articles,
  bookmarkedIds,
  isLoading,
  loadError,
  onToggleBookmark,
  onOpenArticle,
  onRetry,
}) {
  if (isLoading) {
    return (
      <div aria-busy="true" aria-label="Loading articles" className="article-grid" role="status">
        {Array.from({ length: 6 }, (_, index) => (
          <ArticleSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="empty-state" role="alert">
        <BookOpen aria-hidden="true" size={32} />
        <h3>Articles couldn’t be loaded</h3>
        <p>Please try again.</p>
        <button
          className="cdx-button cdx-button--action-progressive cdx-button--weight-primary"
          onClick={onRetry}
          type="button"
        >
          <RotateCw aria-hidden="true" className="button-start-icon" size={16} />
          Try again
        </button>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="empty-state" role="status">
        <SearchX aria-hidden="true" size={32} />
        <h3>No matching articles</h3>
        <p>Try another search term or choose a different topic.</p>
      </div>
    );
  }

  return (
    <div className="article-grid">
      {articles.map((article) => (
        <ArticleCard
          article={article}
          isBookmarked={bookmarkedIds.has(article.id)}
          key={article.id}
          onOpen={() => onOpenArticle(article)}
          onToggleBookmark={onToggleBookmark}
        />
      ))}
    </div>
  );
}
