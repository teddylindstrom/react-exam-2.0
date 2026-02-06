import { useState, useEffect } from "react";
import "./Watchlist.css";

const API_KEY = "144bd582e719cc093563e3a0ea3019db";

/* Här förklarar vi hur användaren kan skapa och hantera sin personliga watchlist. */
function Watchlist() {
  const [movieTitle, setMovieTitle] = useState("");
  const [watchlist, setWatchlist] = useState(() => {
  const saved = localStorage.getItem("watchlist");
  return saved ? JSON.parse(saved) : [];
});
  
  // Spara watchlist när den ändras
  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  // Lägg till film i watchlist
  const addMovie = async (e) => {
  e.preventDefault();
  if (!movieTitle.trim()) return;
  console.log("Lägger till film:", movieTitle);



  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${movieTitle}`
    );

    const data = await response.json();

    if (data.results.length === 0) return;

    const movie = data.results[0]; // första träffen

    const newMovie = {
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      watched: false,
    };
    console.log(newMovie);
    

    setWatchlist([...watchlist, newMovie]);
    setMovieTitle("");
  } catch (error) {
    console.error("Fel vid hämtning av film", error);
  }
};


  // Ta bort film från watchlist
  const removeMovie = (id) => {
  const updated = watchlist.filter((movie) => movie.id !== id);
  setWatchlist(updated);
  localStorage.setItem("watchlist", JSON.stringify(updated));
  };
  // Växla tittad-status för en film
  const toggleWatched = (id) => {
  const updated = watchlist.map((movie) =>
    movie.id === id
      ? { ...movie, watched: !movie.watched }
      : movie
  );
  // Uppdatera state och localStorage
  setWatchlist(updated);
  localStorage.setItem("watchlist", JSON.stringify(updated));
  };


  return (
    <div className="container watchlist-page">
      <div className="watchlist-card">
        <h1>Create your watchlist 🎬</h1>

        <form onSubmit={addMovie} className="watchlist-form">
          <input
            type="text"
            placeholder="Add a movie title..."
            value={movieTitle}
            onChange={(e) => setMovieTitle(e.target.value)}
          />
          <button>Add</button>
        </form>

        {watchlist.length === 0 ? (
          <p className="empty">Your watchlist is empty</p>
        ) : (
      
          <ul className="watchlist">
            {watchlist.map((movie) => (
              <li key={movie.id} className={movie.watched ? "watched" : ""}>
                {movie.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                    alt={movie.title}
                  />
                  ) : (
                  <div className="no-image">No image</div>
                )}

            <span>{movie.title}</span>

            <button onClick={() => toggleWatched(movie.id)}>
              {movie.watched ? "Unwatch" : "Watched"}
            </button>

            <button onClick={() => removeMovie(movie.id)}>✕</button>
          </li>
        ))}
        </ul>

        )}
      </div>
    </div>
  );
}

export default Watchlist;
// Här definierar vi komponenten Watchlist som låter användare skapa och hantera en personlig watchlist för filmer. Användaren kan lägga till och ta bort filmer från listan, och listan sparas i webbläsarens localStorage för att bevara den mellan sessioner.