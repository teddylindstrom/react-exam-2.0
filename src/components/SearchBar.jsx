/* Här importerar vi sökfältet och dess stil */
import "./SearchBar.css";

/*  Vi förklarar hur användaren kan söka efter filmer. */
function SearchBar({ query, setQuery, onSearch }) {
  return (
    <form onSubmit={onSearch} className="search-form">
      <input
        type="text"
        placeholder="Search title..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button>Search</button>
    </form>
  );
}
/* Här exporterar vi komponenten SearchBar */
export default SearchBar;