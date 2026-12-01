import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import searchIcon from "../assets/magnifying-glass.svg";
import homeIcon from "../assets/house.svg";
import movieIcon from "../assets/film-slate.svg";
import monitorIcon from "../assets/monitor.svg";
import plusIcon from "../assets/plus.svg";
import trendupIcon from "../assets/trend-up.svg";
import aadTitle from "../assets/hunter_x_letters_transparent2.png";
import defaultHeroCover from "../assets/huntercover.jpg";
import MovieCard from "../components/MovieCard";
import { formatRating } from "../utils/formatRating";
import {
  fetchAllMedia,
  getMediaId,
  getMediaRoute,
  loadMyList,
  toggleMyList,
} from "../utils/media";
import "./home.css";

const NAV_ITEMS = [
  { id: "home", icon: homeIcon, label: "Home" },
  { id: "movies", icon: movieIcon, label: "Movies" },
  { id: "shows", icon: monitorIcon, label: "Series" },
  { id: "mylist", icon: plusIcon, label: "My List" },
  { id: "trending", icon: trendupIcon, label: "Trending" },
];

function isSeriesItem(item) {
  const itemType = String(item?.type || "").trim().toLowerCase();
  if (itemType === "series") return true;
  if (itemType === "movie") return false;
  return /\b(tv|series|show)\b/i.test(
    `${item?.genre || ""} ${item?.name || ""} ${item?.desc || ""}`
  );
}

function Home() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [movies, setMovies] = useState([]);
  const [slideIndex, setSlideIndex] = useState(0);
  const [myListIds, setMyListIds] = useState(loadMyList);

  useEffect(() => {
    fetchAllMedia().then(setMovies);
  }, []);

  const query = searchTerm.trim().toLowerCase();
  const showHero = activeTab === "home" && !query;

  useEffect(() => {
    if (!showHero || movies.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % movies.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [showHero, movies.length]);

  const moviesOnly = movies.filter((item) => !isSeriesItem(item));
  const seriesOnly = movies.filter((item) => isSeriesItem(item));
  const trendingMovies = [...movies].sort((a, b) => (b.likes || 0) - (a.likes || 0));

  const tabConfig = {
    home: { items: movies, title: "Movies", empty: "No movies available." },
    movies: { items: moviesOnly, title: "Movies", empty: "No movies available." },
    shows: {
      items: seriesOnly,
      title: "Series",
      empty: 'No series found. Add type: "series" in MongoDB to list series here.',
    },
    mylist: {
      items: movies.filter((item) => myListIds.includes(getMediaId(item))),
      title: "My List",
      empty: "Your list is empty. Click + on a movie or series to save it.",
    },
    trending: {
      items: trendingMovies,
      title: "Trending Now",
      empty: "No trending titles available.",
    },
  }[activeTab];

  const filteredMovies = query
    ? tabConfig.items.filter((movie) =>
        [movie.name, movie.genre, movie.cast]
          .flat()
          .filter(Boolean)
          .some((field) => String(field).toLowerCase().includes(query))
      )
    : tabConfig.items;

  const activeSlideIndex = movies.length > 0 ? slideIndex % movies.length : 0;
  const currentHero = movies[activeSlideIndex] || null;
  const heroBgLayers = [
    currentHero?.cover ? `url("${currentHero.cover}")` : null,
    currentHero?.poster ? `url("${currentHero.poster}")` : null,
    `url("${defaultHeroCover}")`,
  ].filter(Boolean);

  const mainClassName = [
    "home-main",
    !showHero && (showSearch || query) ? "searching" : "",
    !showHero && !showSearch && !query ? "tab-view" : "",
  ]
    .filter(Boolean)
    .join(" ");

  function handleOpenMovie(movie, autoPlay = false) {
    const route = getMediaRoute(movie, autoPlay);
    navigate(route.pathname, { state: route.state });
  }

  function handleSelectTab(tab) {
    setActiveTab(tab);
    if (tab === "home") {
      setSearchTerm("");
      setShowSearch(false);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleToggleSearch() {
    setShowSearch((prev) => {
      if (prev) setSearchTerm("");
      return !prev;
    });
  }

  function handleLogout() {
    localStorage.removeItem("user");
    navigate("/login");
  }

  const homeSections = [
    { title: "Trending", movies: trendingMovies, emptyMessage: "No trending movies available." },
    { title: "Movies", movies: moviesOnly, emptyMessage: "No movies available." },
    {
      title: "Series",
      movies: seriesOnly,
      emptyMessage: 'No series added yet (set type: "series" in MongoDB).',
    },
  ];

  return (
    <div className="netflix">
      <div className="sidebar">
        <button
          type="button"
          className={`sidebar-btn ${showSearch ? "active" : ""}`}
          onClick={handleToggleSearch}
          title="Search"
          aria-label="Toggle search"
          aria-expanded={showSearch}
        >
          <img src={searchIcon} alt="Search" />
        </button>
        {NAV_ITEMS.map(({ id, icon, label }) => (
          <button
            key={id}
            type="button"
            className={`sidebar-btn ${activeTab === id ? "active" : ""}`}
            onClick={() => handleSelectTab(id)}
            title={label}
            aria-label={label}
          >
            <img src={icon} alt={label} />
          </button>
        ))}
      </div>

      <div className={mainClassName}>
        <div className="top-header">
          <button
            type="button"
            className="brand-logo"
            onClick={() => handleSelectTab("home")}
          >
            NET MIRROR
          </button>
          {showSearch && (
            <div className="search-bar">
              <input
                type="text"
                className="search-input"
                placeholder="Search movies by title, genre, or cast..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
              {searchTerm && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  Clear
                </button>
              )}
            </div>
          )}
          <button type="button" className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {showHero && (
          <div className="hero">
            <div
              className="hero-bg"
              style={{ backgroundImage: heroBgLayers.join(", ") }}
            />
            {currentHero?.name ? (
              <h1 className="hero-slide-title">{currentHero.name}</h1>
            ) : (
              <img src={aadTitle} alt="Featured title" />
            )}
            <p className="hero-rating">
              Rating : {formatRating(currentHero?.rating) || "5/10"}
            </p>
            <p>{currentHero?.streams || "2M Streams"}</p>
            <div className="hero-button">
              <button
                type="button"
                className="playbutton"
                onClick={() => handleOpenMovie(currentHero, true)}
              >
                Play
              </button>
              <button
                type="button"
                className="trailerbutton"
                onClick={() => handleOpenMovie(currentHero, false)}
              >
                Watch Trailer
              </button>
            </div>
            {movies.length > 1 && (
              <>
                <button
                  type="button"
                  className="hero-nav-btn hero-prev"
                  onClick={() =>
                    setSlideIndex((prev) => (prev - 1 + movies.length) % movies.length)
                  }
                  aria-label="Previous slide"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="hero-nav-btn hero-next"
                  onClick={() => setSlideIndex((prev) => (prev + 1) % movies.length)}
                  aria-label="Next slide"
                >
                  ›
                </button>
                <div className="hero-dots">
                  {movies.map((slide, idx) => (
                    <button
                      key={getMediaId(slide) || idx}
                      type="button"
                      className={`hero-dot ${idx === activeSlideIndex ? "active" : ""}`}
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === "home" && !query ? (
          <div className="sections-stack">
            {homeSections.map((section) => (
              <MovieCard
                key={section.title}
                movies={section.movies}
                title={section.title}
                emptyMessage={section.emptyMessage}
                myListIds={myListIds}
                onToggleMyList={(item) => setMyListIds((prev) => toggleMyList(prev, item))}
                onSelectMovie={handleOpenMovie}
              />
            ))}
          </div>
        ) : (
          <MovieCard
            movies={filteredMovies}
            title={query ? `Results for "${searchTerm.trim()}"` : tabConfig.title}
            emptyMessage={query ? "No matching titles found." : tabConfig.empty}
            myListIds={myListIds}
            onToggleMyList={(item) => setMyListIds((prev) => toggleMyList(prev, item))}
            onSelectMovie={handleOpenMovie}
          />
        )}
      </div>
    </div>
  );
}

export default Home;
