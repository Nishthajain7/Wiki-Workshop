import { Bookmark, BookmarkCheck, ArrowUpRight } from "lucide-react";

function formatDate(date) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function ArticleCard({
  article,
  isBookmarked,
  onToggleBookmark,
  onOpen,
}) {
  return (
    <article className="article-card">
      <div className="article-card__topline">
        <span className="article-category">{article.category}</span>
        <button
          aria-label={`${isBookmarked ? "Remove bookmark from" : "Bookmark"} ${article.title}`}
          aria-pressed={isBookmarked}
          className={`cdx-button cdx-button--weight-quiet cdx-button--icon-only bookmark-button ${
            isBookmarked ? "bookmark-button--saved" : ""
          }`}
          onClick={() => onToggleBookmark(article.id)}
          title={isBookmarked ? "Remove bookmark" : "Bookmark article"}
          type="button"
        >
          {isBookmarked ? (
            <BookmarkCheck aria-hidden="true" size={20} />
          ) : (
            <Bookmark aria-hidden="true" size={20} />
          )}
        </button>
      </div>
      <h3 className="article-card__title">{article.title}</h3>
      <p className="article-card__description">{article.description}</p>
      <div className="article-card__meta">
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        <span>{article.readTime}</span>
      </div>
      <div className="article-card__actions">
        <button
          className="cdx-button cdx-button--action-progressive cdx-button--weight-primary"
          onClick={onOpen}
          type="button"
        >
          Read article
          <ArrowUpRight aria-hidden="true" className="button-end-icon" size={16} />
        </button>
      </div>
    </article>
  );
}
