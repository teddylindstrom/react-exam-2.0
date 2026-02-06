/* Här importerar vi stil för movie cards eller "filmkorten" och funktion*/
import "./MovieGrid.css";
import MovieCard from "./MovieCard";

/* Vi förklarar hur filmerna ska visas i ett rutnät. */
function MovieGrid({ movies, onMovieClick }) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={() => onMovieClick(movie.id)}
        />
      ))}
    </div>
  );
}
/* Här exporterar vi komponenten MovieGrid*/
export default MovieGrid;