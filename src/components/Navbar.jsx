import React from 'react';
import "./Navbar.css";
import logo from '../assets/logo.png';
import {Link} from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
      <nav className='navbar'>

        <div className='nav-left'>
            <img src={logo} alt="logo" className='logo1'/>
            <div className="search-container">
  
            <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
             <path fill="none" stroke="currentColor" stroke-width="2" d="M21 21l-4.35-4.35M19 11a8 8 0 11-16 0 8 8 0 0116 0z"/>
             </svg>
             <input type="text" placeholder="Search here..." className="search-input"/>
            </div>
            </div>
        <ul className='nav-links'>
            <li><Link to="/" >Home</Link></li>
            <li><Link to="/blogs" >Blogs</Link></li>
            <li><Link to="/recpies" >Recipes</Link></li>
            <li><Link to="/writes" >Writes</Link></li>
            </ul>

            
            <div className="nav-right">
           {/* Account */}
        <button className="account-btn"> Account</button>
      

        {/* Subscribe */}
        <button className="subscribe-btn"> Subscribe </button>
        </div>
         </nav>
      </div>
    );
}

export default Navbar

