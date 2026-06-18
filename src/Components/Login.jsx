import React, { useState } from "react";
import "./Login.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-container">
      {/* Left Section */}
      <div className="left-panel">
        <div className="content">
          <h1>Account Login</h1>
          <p>
            Welcome to your portal workflow,where making
            a chance begins at the click of a button.
          </p>

          <div className="illustration">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="admin"
            />
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="right-panel">
        <div className="login-card">
          <div className="icon-circle">
            🔐
          </div>

          <h2>Sign In</h2>
          <p>Please sign in to continue</p>

          <form>
            <div className="input-group">
              <input
                type="email"
                placeholder="Enter your email"
              />
            </div>

            <div className="input-group password-group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
              />

              <span
                className="toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>

            <div className="options">
                <label>
                <input type="checkbox" />
                Remember Me
              </label>

              <a href="/">Forgot Password?</a>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <div className="footer-text">
            Secure access for authorized administrators only
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;