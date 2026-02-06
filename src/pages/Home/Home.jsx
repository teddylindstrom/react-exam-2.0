/* Här importerar vi nödvändiga bibliotek och komponenter. Vi förklarar hur komponenterna används i appen. */
import { useState, useEffect } from "react";
import "./Home.css";
import SearchBar from "../../components/SearchBar";
import MovieGrid from "../../components/MovieGrid";
import MovieModal from "../../components/MovieModal";
import Loading from "../../components/Loading";

/* Här definierar vi API-nyckeln.  */
const API_KEY = "144bd582e719cc093563e3a0ea3019db";

/* Function gör så att vi kan hämta och visa filmer. */
function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [movieDetails, setMovieDetails] = useState(null);

  const fetchMovies = (searchQuery = "") => {
    setLoading(true);
    setError("");

    const url = searchQuery
      ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=sv-SE&query=${encodeURIComponent(searchQuery)}`
      : `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=sv-SE&page=1`;

    fetch(url)
      .then(res => res.json())
      .then(data => setMovies(data.results || []))
      .catch(() => setError("Kunde inte hämta filmer"))
      .finally(() => setLoading(false));
  };

  const fetchMovieDetails = (id) => {
    setLoading(true);

    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=sv-SE`)
      .then(res => res.json())
      .then(data => setMovieDetails(data))
      .finally(() => setLoading(false));
  };

  /* Här hämtar vi populära filmer vid första renderingen.  */
  useEffect(() => {
    fetchMovies();
  }, []);

  /* Watchlisten sparas i webbläsarens localStorage för att bevara den mellan sessioner. */
  const addToWatchlist = (movie) => {
  const stored = JSON.parse(localStorage.getItem("watchlist")) || [];

  // Undvik att samma film läggs till flera gånger
  if (stored.some((m) => m.id === movie.id)) return;

  // Lägg till filmen i watchlisten
  const updated = [
    ...stored,
    {
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      watched: false,
    },
  ];

  // Spara den uppdaterade watchlisten
  localStorage.setItem("watchlist", JSON.stringify(updated));
};

  /* Här definierar vi renderingen av komponenten */
  return (
    <div className="container">
      <h1 className="title">Movie Space 🎬</h1>
      <h2>Welcome to your personal movie space</h2>
        <ul>
          <li>Create your personal lists for you and your loved ones</li>
          <li>Thanks to The Movie Data Base, 
            you can easily find information about your favorite movies.</li>
          <li>Stay tuned for the latest movie releases and news.</li>
        </ul>

        

      <SearchBar
        query={query}
        setQuery={setQuery}
        onSearch={(e) => {
          e.preventDefault();
          fetchMovies(query);
        }}
      />

      {loading && <Loading text="Loading movies..." />}
      {error && <p className="error">{error}</p>}

      {!loading && (
        <MovieGrid
          movies={movies}
          onMovieClick={fetchMovieDetails}
        />
      )}

      <MovieModal
      movie={movieDetails}
      onClose={() => setMovieDetails(null)}
      onAddToWatchlist={addToWatchlist}
      />

    </div>
  );
}

/* Här exporterar vi komponenten Home. */
export default Home;