
import { useNavigate } from 'react-router-dom';
import { formatRating } from '../utils/formatRating';
import './Moviecard.css';

function MovieCard({
  movies = [],
  title = "treanding",
  emptyMessage = "",
  myListIds = [],
  onToggleMyList,
  onSelectMovie,
}) {
  const navigate = useNavigate();

  function handleWatch(item, autoPlay = false) {
    if (onSelectMovie) {
      onSelectMovie(item, autoPlay);
    } else if (item?._id) {
      navigate(`/movies/${item._id}`, { state: { movie: item, autoPlay } });
    } else {
      navigate("/movies", { state: { movie: item, autoPlay } });
    }
  }

  return (
   <div>
    <div className="movieso">
      <h1 className="title">{title}</h1>
      
      {movies.length === 0 && emptyMessage ? (
        <p className="empty-state">{emptyMessage}</p>
      ) : (
        <div className="list">
          {movies.map((item) => {
            const itemId = item._id || item.id || item.name;
            const inList = myListIds.includes(itemId);
            const ratingText = formatRating(item.rating) || "5/10";
            return (
              <div key={itemId} className="movie-item">
                <span className="rating-badge" aria-label={`Rating ${ratingText}`}>
                  ★ {ratingText}
                </span>
                <img
                  src={item.poster}
                  alt={item.name || "Movie poster"}
                  title={item.name || ""}
                  onClick={() => handleWatch(item, false)}
                />
                <button
                  type="button"
                  className="watch-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleWatch(item, true);
                  }}
                >
                  ▶ Watch
                </button>
                {onToggleMyList && (
                  <button
                    type="button"
                    className={`mylist-btn ${inList ? "added" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleMyList(item);
                    }}
                    title={inList ? "Remove from My List" : "Add to My List"}
                    aria-label={inList ? "Remove from My List" : "Add to My List"}
                  >
                    {inList ? "✓" : "+"}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

    </div>

  </div>
  )
}

export default MovieCard