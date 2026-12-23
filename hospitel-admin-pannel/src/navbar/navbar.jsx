import React from "react";
import "./navbar.css";
import { assets } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";
import { useClerk, UserButton, useUser} from "@clerk/clerk-react";

const Navbar = () => {

  const navigate = useNavigate()
  const { openSignIn } = useClerk()
  const { user } = useUser() 

  return (
    <div className="navbar">
      <div className="nav-menu">
        <div className="nav-menu-item">
         { user && 
         <>
          <img onClick={() => navigate('/')} src={assets.logo} alt="Logo" />
          <h3 className="username">Hi! {user.firstName}</h3>
          </>}
        </div>

        <div className="nav-right">
         { user &&
         <>
          <img className="nav-bell" onClick={() => navigate('/report')} src={assets.bill_icon} alt="Bill Icon" />
          </>}
          { user ? <UserButton /> :
            <button  className="user-account" onClick={() => openSignIn()}>Create Account</button>}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
