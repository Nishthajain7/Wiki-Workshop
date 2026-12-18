import { BookOpen } from "lucide-react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-content">
        <a aria-label="Article Explorer home" className="brand" href="#home">
          <span aria-hidden="true" className="brand-mark">
            <BookOpen size={21} strokeWidth={2} />
          </span>
          <span>Article Explorer</span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#articles">Articles</a>
          <a href="#categories">Topics</a>
          <a href="#about">About</a>
        </nav>
      </div>
    </header>
  );
}
