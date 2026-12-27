
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      await signInWithEmailAndPassword(auth, email, password);

      alert("Login successful!");
      navigate("/home");
    } catch (error) {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg-glow glow-one"></div>
      <div className="login-bg-glow glow-two"></div>

      <div className="login-container">
        <div className="login-left">
          <span className="login-tag">WELCOME BACK</span>

          <h1>
            Your next
            <br />
            chapter starts
            <br />
            <span>here.</span>
          </h1>

          <p>
            Sign in to explore ideas, read blogs and stay connected
            with my developer journey.
          </p>

          <div className="login-decoration">
            <div className="deco-circle circle-one"></div>
            <div className="deco-circle circle-two"></div>
            <div className="deco-circle circle-three"></div>
            <span className="deco-code">{"< / >"}</span>
          </div>

          <div className="login-left-footer">
            <span>DESIGNED & BUILT WITH PASSION</span>
            <span>© 2026 KARTHIKA</span>
          </div>
        </div>

        <div className="login-right">
          <div className="login-form-header">
            <div className="login-logo">K<span>.</span></div>
            <span className="login-status">
              <i></i> SECURE ACCESS
            </span>
          </div>

          <div className="login-heading">
            <span className="login-small-title">YOUR ACCOUNT</span>
            <h2>Welcome back!</h2>
            <p>Enter your details to continue.</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="login-input-group">
              <label>Email address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-input-group">
              <label>Password</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            {error && <div className="login-error">{error}</div>}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
              <span>↗</span>
            </button>
          </form>

          <div className="login-register">
            Don't have an account?
            <button onClick={() => navigate("/signup")}>
              Create account
            </button>
          </div>

          <div className="login-bottom-note">
            <span>✦</span> YOUR SPACE. YOUR JOURNEY.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
