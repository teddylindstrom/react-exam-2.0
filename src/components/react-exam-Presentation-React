/* Här importerar vi stil för filmkortet */
import "./MovieCard.css";

/* Vi förklarar hur varje filmkort ska visas med bild och titel. */
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

/* Vi förklarar hur varje filmkort ska visas med bild och titel. */
function MovieCard({ movie, onClick }) {
  return (
    <div className="movie-card" onClick={onClick}>
      {movie.poster_path ? (
        <img
          src={`${IMAGE_BASE_URL}${movie.poster_path}`}
          alt={movie.title}
        />
      ) : (
        <div className="no-image">No picture</div>
      )}
      <div className="movie-info">
        <h3>{movie.title}</h3>
      </div>
    </div>
  );
}

/* Här exporterar vi komponenten MovieCard */
export default MovieCard;