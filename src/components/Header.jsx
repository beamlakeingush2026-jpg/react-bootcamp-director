export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Bootcamp directory home">
        <span className="brand-mark" aria-hidden="true">
          &lt;/&gt;
        </span>
        <span>build<span className="brand-highlight">together</span></span>
      </a>
      <span className="header-label">COMMUNITY DIRECTORY</span>
    </header>
  );
}
