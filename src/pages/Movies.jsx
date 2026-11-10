
import mtitle from"../assets/hunter_x_letters_transparent.png";
import plus from"../assets/add-circle-line (1).svg"
import like from"../assets/thumb-up-line.svg"
import'./movies.css';
import MovieCard from "../components/MovieCard";



function Movies() {
  return (
    <div className="m-section">
    <div className="m-hero">
      <img src={mtitle} alt="" />
      <div className="m-hero-button">
      <button className="ply">play</button>
      <div className="spcl">
      <button><img src={like} alt="" /></button>
      <button><img src={plus} alt="" /></button>
      </div>
      </div>

    </div>
    <div className="content">
      <div className="side1">
        <p>this a anime about nothing u just go watch fuvker and tell us review hi hello asalamualaikum go and see movie its amovie of adventure ,thriller etc.. if its a lie come and tell me review </p>


      </div>
      <div className="side2">
      <div className="cast">
        <h1>cast</h1><p>mappaa studo toi animetion</p>
      </div>
      <div className="grane">
        <h1>grane</h1><p>comady adventure action shogan</p>
      </div>
      </div>
    </div>
    <MovieCard/>
    </div>
  )
}

export default Movies