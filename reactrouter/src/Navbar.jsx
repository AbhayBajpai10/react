import React from "react";
import './header.css'
import { NavLink } from "react-router";

// navNavLink is better than NavLink coz navlink works with active class 
// ye hamko bta deta h ki ham current me kis option pr h 
function Navbar() {
  return (
    <div className="header">
      <div>
        <NavLink to="/" className="link">
          <h2>Logo</h2>
        </NavLink>
      </div>
      <div>
        <ul>
          <li>
            <NavLink className="link" to="/home">Home</NavLink>
            <br />
          </li>
          <li>
            <NavLink className="link" to="/about">About</NavLink>
            <br />
          </li>
          <li>
            <NavLink className="link" to="/login">Login</NavLink>
            <br />
          </li>
           <li>
            <NavLink className="link" to="/college">College</NavLink>
            <br />
          </li>
          <li>
            <NavLink className="link" to="/users">Users</NavLink>
            <br />
          </li>
           <li>
            <NavLink className="link" to="/users/list">List</NavLink>
            <br />
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
