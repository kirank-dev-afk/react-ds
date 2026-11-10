import React from 'react'
import onepiece from "../assets/1.jpg"
import blackclover from"../assets/black.jpg"
import bleach from"../assets/bleach.jpg"
import jojo from "../assets/jojo.jpg"
import dragonball from"../assets/dra.jpg"
import hunterxhunter from"../assets/hunter.jpg"
import dan from"../assets/images.jpg"
import juju from"../assets/juju.webp"
import './moviecard.css';

function MovieCard({Mtitle}) {
  return (
   <div>
    <div className="movieso">
      <h1>{Mtitle}</h1>
      <div className="list">
        <img src={onepiece} alt="" />
        <img src={blackclover} alt="" />
        <img src={bleach} alt="" />
        <img src={jojo} alt="" />
        <img src={dragonball} alt="" />
         <img src={hunterxhunter} alt="" />
         <img src={dan} alt="" />
         <img src={juju} alt="" />
      </div>

    </div>

  </div>
  )
}

export default MovieCard