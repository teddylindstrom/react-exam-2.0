/* Här importerar vi stil för filmmodalen */
import "./MovieModal.css";

/* Visa detaljerad information utan att lämna sidan. */
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

/* Utformningen av modalen syftar till att ge en tydlig och informativ vy av filmens detaljer. */
function MovieModal({ movie, onClose, onAddToWatchlist }) {
  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>

        {movie.poster_path && (
          <img
            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
          />
        )}

        <div className="modal-content">
          <h2>{movie.title}</h2>
          <button
          className="watchlist-btn"
          onClick={() => onAddToWatchlist(movie)}
          >
          ➕ Add to watchlist
          </button>


          <p>
            <strong>Betyg:</strong>{" "}
            {movie.vote_average
              ? `⭐ ${movie.vote_average.toFixed(1)} / 10`
              : "Inget betyg"}
          </p>

          <p>
            <strong>Released:</strong>{" "}
            {movie.release_date || "Okänt"}
          </p>

          <p>
            {movie.overview?.trim()
              ? movie.overview
              : "Ingen svensk beskrivning tillgänglig."}
          </p>
        </div>
      </div>
    </div>
  );
}

/* Här exporterar vi komponenten MovieModal */
export default MovieModal;