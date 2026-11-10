import searchIcon from "../assets/magnifying-glass.svg";
import homeIcon from "../assets/house.svg";
import movieIcon from "../assets/film-slate.svg";
import monitorIcon from "../assets/monitor.svg";
import plusIcon from "../assets/plus.svg";
import trendupIcon from "../assets/trend-up.svg";
import aadTitle from "../assets/hunter_x_letters_transparent2.png";

import'./home.css';
import MovieCard from "../components/MovieCard"

function Home() {
  return (
   <div className="netflix">
    <div className="sidebar">
     <img src={searchIcon} alt="" />
     <img src={homeIcon} alt="" />
     <img src={movieIcon} alt="" />
     <img src={monitorIcon} alt="" />
     <img src={plusIcon} alt="" />
    <img src={trendupIcon} alt="" />
    </div>
    <div className="home-main">
      <div className="hero">
          <img src={aadTitle} alt="" />
          <p>Rating : 6/10</p>
          <p>2M Streams</p>
          <div className="hero-button">
            <button className="playbutton">Play</button>
            <button className="trailerbutton">Watch Trailer</button>
          </div>
       
      </div>
    <MovieCard Mtitle="New This Week"/>
    <MovieCard Mtitle="movies"/>
    <MovieCard Mtitle="ova"/>
    <MovieCard Mtitle="special"/>
  </div>
  </div>
  )
  }

export default Home