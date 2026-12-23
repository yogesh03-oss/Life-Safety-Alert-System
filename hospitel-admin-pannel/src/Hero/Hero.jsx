import React from "react";
import "./hero.css";
import { assets } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";
import { useClerk, useUser} from "@clerk/clerk-react";

const Hero = () => {

  const { user } = useUser()
  const { openSignIn } = useClerk()

  const navigate = useNavigate()

  return (
    <div className="hero">
      <video
        className="hero-video"
        src={assets.road_acc}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>Emergency SOS System</h1>
        <p>Immediate Help for Accidents</p>
        <button className="hero-btn" >
          { user ?
        
           <span onClick={() => navigate('/report')}>Reports</span>
        : <span onClick={() => openSignIn()}>Create Account</span>}
          </button>
      </div>
    </div>
  );
};

export default Hero;
