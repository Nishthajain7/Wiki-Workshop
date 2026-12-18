import { useEffect, useRef } from "react";
import { Bookmark, BookmarkCheck, X } from "lucide-react";

export default function ArticleModal({
  article,
  isBookmarked,
  onClose,
  onToggleBookmark,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !article) return undefined;

    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [article]);

  if (!article) return null;

  const formattedDate = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${article.publishedAt}T00:00:00Z`));

  return (
    <dialog
      aria-describedby="article-modal-description"
      aria-labelledby="article-modal-title"
      className="article-modal"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      ref={dialogRef}
    >
      <div className="modal-heading">
        <div>
          <span className="article-category">{article.category}</span>
          <h2 id="article-modal-title">{article.title}</h2>
        </div>
        <button
          aria-label="Close article"
          className="cdx-button cdx-button--weight-quiet cdx-button--icon-only modal-close"
          onClick={onClose}
          type="button"
        >
          <X aria-hidden="true" size={20} />
        </button>
      </div>
      <p className="modal-meta">
        <time dateTime={article.publishedAt}>{formattedDate}</time>
        <span aria-hidden="true">·</span>
        <span>{article.readTime}</span>
      </p>
      <p className="modal-description" id="article-modal-description">
        {article.description}
      </p>
      <p className="modal-body">{article.body}</p>
      <button
        aria-pressed={isBookmarked}
        className={`cdx-button cdx-button--weight-quiet modal-bookmark ${
          isBookmarked ? "modal-bookmark--saved" : ""
        }`}
        onClick={() => onToggleBookmark(article.id)}
        type="button"
      >
        {isBookmarked ? (
          <BookmarkCheck aria-hidden="true" className="button-start-icon" size={18} />
        ) : (
          <Bookmark aria-hidden="true" className="button-start-icon" size={18} />
        )}
        {isBookmarked ? "Saved" : "Save article"}
      </button>
    </dialog>
  );
}
