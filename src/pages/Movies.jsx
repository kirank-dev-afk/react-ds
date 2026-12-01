import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import mtitle from "../assets/hunter_x_letters_transparent.png";
import defaultCover from "../assets/huntercover.jpg";
import plus from "../assets/add-circle-line (1).svg";
import like from "../assets/thumb-up-line.svg";
import MovieCard from "../components/MovieCard";
import { formatRating } from "../utils/formatRating";
import {
  fetchAllMedia,
  getMediaId,
  getMediaRoute,
  loadMyList,
  toggleMyList,
} from "../utils/media";
import "./movies.css";

const FALLBACK_MOVIE = {
  name: "Hunter × Hunter",
  rating: "5/10",
  desc: 'Hunter × Hunter (pronounced "hunter hunter"[4]) is a Japanese manga series written and illustrated by Yoshihiro Togashi. It has been serialized in Shueisha\'s shōnen manga magazine Weekly Shōnen Jump since March 1998, although the manga has frequently gone on extended hiatuses since 2006.',
  cast: "mappaa studo toi animetion",
  genre: "comady adventure action shogan",
};

function getYouTubeEmbedUrl(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const videoId = parsed.pathname.slice(1);
      return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : "";
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) return url;
      const videoId = parsed.searchParams.get("v");
      return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : "";
    }
  } catch {
    return "";
  }
  return "";
}

function resolveVideoSrc(video) {
  if (!video) return "";
  if (video.startsWith("/videos/")) return `http://localhost:5000${video}`;
  if (!video.startsWith("http") && !video.startsWith("/") && !video.startsWith("data:")) {
    return `http://localhost:5000/videos/${video}`;
  }
  return video;
}

function formatListValue(value) {
  return Array.isArray(value) ? value.join(", ") : value || "N/A";
}

function Movies() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [fetchedMovie, setFetchedMovie] = useState(null);
  const [allMovies, setAllMovies] = useState([]);
  const [playingId, setPlayingId] = useState(() =>
    location.state?.autoPlay ? getMediaId(location.state.movie) : null
  );
  const [selectedEpisodeIndex, setSelectedEpisodeIndex] = useState(0);
  const [likedId, setLikedId] = useState(null);
  const [myListIds, setMyListIds] = useState(loadMyList);

  useEffect(() => {
    if (!id) return;
    let active = true;
    axios
      .get(`http://localhost:5000/movies/${id}`)
      .then((res) => {
        if (active) setFetchedMovie(res.data);
      })
      .catch((err) => console.log(err));
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    let active = true;
    fetchAllMedia().then((items) => {
      if (active) setAllMovies(items);
    });
    return () => {
      active = false;
    };
  }, []);

  const currentMovie =
    (id && fetchedMovie?._id === id ? fetchedMovie : null) ||
    location.state?.movie ||
    (id ? null : allMovies[0]) ||
    fetchedMovie ||
    FALLBACK_MOVIE;

  const currentId = getMediaId(currentMovie);
  const isPlaying = playingId === currentId;
  const liked = likedId === currentId;
  const inMyList = myListIds.includes(currentId);
  const relatedMovies = allMovies.filter((item) => getMediaId(item) !== currentId);

  const episodes = Array.isArray(currentMovie.episodes) ? currentMovie.episodes : [];
  const activeVideoField = episodes[selectedEpisodeIndex]?.video || currentMovie.video;
  const youtubeEmbed = getYouTubeEmbedUrl(activeVideoField);
  const videoSrc = resolveVideoSrc(activeVideoField);

  const bgLayers = [
    currentMovie.cover ? `url("${currentMovie.cover}")` : null,
    currentMovie.poster ? `url("${currentMovie.poster}")` : null,
    `url("${defaultCover}")`,
  ].filter(Boolean);

  const ratingText = formatRating(currentMovie.rating) || "5/10";

  async function handleLike() {
    if (!currentMovie._id || liked) return;
    try {
      const res = await axios.patch(`http://localhost:5000/movies/${currentMovie._id}/like`);
      setFetchedMovie(res.data);
      setAllMovies((prev) =>
        prev.map((item) => (item._id === res.data._id ? res.data : item))
      );
      setLikedId(currentId);
    } catch (err) {
      console.log(err);
    }
  }

  function handleSelectMovie(selected, autoPlay = false) {
    setSelectedEpisodeIndex(0);
    setPlayingId(autoPlay ? getMediaId(selected) : null);
    const route = getMediaRoute(selected, autoPlay);
    navigate(route.pathname, { state: route.state });
  }

  return (
    <div className="m-section">
      <div className="m-hero">
        <div className="m-hero-bg" style={{ backgroundImage: bgLayers.join(", ") }} />
        <button type="button" className="back-btn" onClick={() => navigate("/home")}>
          ← Back
        </button>

        {currentMovie.name ? (
          <div className="m-header">
            <div className="m-meta">
              <span className="m-type-badge">
                {String(currentMovie.type || "movie").toLowerCase() === "series"
                  ? "Series"
                  : "Movie"}
              </span>
              <span className="m-rating-badge">★ {ratingText}</span>
            </div>
            <h1 className="m-title">{currentMovie.name}</h1>
          </div>
        ) : (
          <img src={mtitle} alt="Movie title" />
        )}

        <div className="m-hero-button">
          <button
            type="button"
            className="ply"
            onClick={() => setPlayingId((prev) => (prev === currentId ? null : currentId))}
          >
            {isPlaying ? "close" : "play"}
          </button>
          <div className="spcl">
            <button
              type="button"
              className={liked ? "active-icon" : ""}
              onClick={handleLike}
              title="Like"
              aria-label="Like movie"
            >
              <img src={like} alt="Like" />
              {typeof currentMovie.likes === "number" && (
                <span className="like-count">{currentMovie.likes}</span>
              )}
            </button>
            <button
              type="button"
              className={inMyList ? "active-icon" : ""}
              onClick={() => setMyListIds((prev) => toggleMyList(prev, currentMovie))}
              title={inMyList ? "Remove from My List" : "Add to My List"}
              aria-label="Toggle My List"
            >
              <img src={plus} alt="My List" />
            </button>
          </div>
        </div>
      </div>

      {isPlaying && (
        <div className="player-box">
          {youtubeEmbed ? (
            <iframe
              className="movie-player"
              src={youtubeEmbed}
              title={currentMovie.name || "Movie Player"}
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
            />
          ) : videoSrc ? (
            <video className="movie-player" src={videoSrc} controls autoPlay />
          ) : (
            <p className="no-video">No video URL added for this movie yet.</p>
          )}
        </div>
      )}

      {episodes.length > 0 && (
        <div className="episodes-section">
          <h2>Episodes</h2>
          <div className="episodes-list">
            {episodes.map((ep, idx) => (
              <button
                key={ep._id || `${ep.season || 1}-${ep.episodeNumber || idx}`}
                type="button"
                className={`episode-btn ${idx === selectedEpisodeIndex ? "active" : ""}`}
                onClick={() => {
                  setSelectedEpisodeIndex(idx);
                  setPlayingId(currentId);
                }}
              >
                {`S${ep.season || 1} E${ep.episodeNumber || idx + 1}${ep.title ? `: ${ep.title}` : ""}`}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="content">
        <div className="side1">
          <p>{currentMovie.desc || "No description available."}</p>
        </div>
        <div className="side2">
          <div className="rating">
            <h1>rating</h1>
            <p className="rating-text">★ {ratingText}</p>
          </div>
          <div className="cast">
            <h1>cast</h1>
            <p>{formatListValue(currentMovie.cast)}</p>
          </div>
          <div className="grane">
            <h1>genre</h1>
            <p>{formatListValue(currentMovie.genre)}</p>
          </div>
        </div>
      </div>

      <MovieCard
        movies={relatedMovies}
        title="More Movies"
        myListIds={myListIds}
        onToggleMyList={(item) => setMyListIds((prev) => toggleMyList(prev, item))}
        onSelectMovie={handleSelectMovie}
      />
    </div>
  );
}

export default Movies;
