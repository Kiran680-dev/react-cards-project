import React from 'react'
import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa6";

const Cards = (props) => {

  return (
    <div className='box'>
           <div className='top'>
              <img src={props.image} alt=''></img>
           </div>

           <div className='intro'>
              <h3>{props.name}</h3>
              <p>{props.job}</p>
           </div>

           <div className='skills'>
           {props.skills?.map((skill, i) => (
            <p key={i}>{skill}</p>
          ))}
           </div>

           <div className='social'>
              <p>Follow more</p>
              <div className='links'>
              <a href={props.social.instagram} target="_blank">
                  <FaInstagram />
              </a>
          
              <a href={props.social.twitter} target="_blank">
                  <FaTwitter />
              </a>
          
              <a href={props.social.facebook} target="_blank">
                  <FaFacebook />
              </a>
          
              <a href={props.social.telegram} target="_blank">
                  <FaTelegram />
              </a>
              </div> 
           </div>
    </div>
  )
}

export default Cards
