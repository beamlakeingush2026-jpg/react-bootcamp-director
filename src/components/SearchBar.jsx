export default function SearchBar({ value, onChange }) {
  return (
    <label className="search-field">
      <svg
        className="search-icon"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.2 4.2" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by name or course..."
        aria-label="Search students by name or course"
      />
      <kbd>⌘ K</kbd>
    </label>
  );
}
