import React, { useState } from "react";

function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="login-page">

      {/* LEFT SIDE IMAGE */}
      <div className="login-image">
        <img
  src="https://plus.unsplash.com/premium_photo-1728970536937-f6a4ae97573d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZWNvbW1lcmNlJTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
  alt="shopping"
/>
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="login-form-container">
        <div className="glass-card">
          <h2>Welcome Back!</h2>
          <p className="sub">Login to Continue Shopping</p>

          <div className="input-box">
            <span>👤</span>
            <input
              type="text"
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="input-box">
            <span>🔒</span>
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            className="login-btn"
            onClick={() => {
              if (username && password) {
                setUser(username);
              } else {
                alert("Please enter valid credentials");
              }
            }}
          >
            Login
          </button>

          <p className="extra">Forgot password?</p>
        </div>
      </div>

    </div>
  );
}

export default Login;