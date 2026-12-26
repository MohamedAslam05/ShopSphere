import React from "react";
import { Link } from "react-router-dom";

function Navbar({ setUser }) {
  return (
    <div className="navbar">
      <div className="navbar-inner">

        <h2>ShopSphere</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/checkout">Orders</Link>
          <Link to="/profile">Profile</Link>

          <button onClick={() => setUser(null)}>
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default Navbar;