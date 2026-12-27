
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import "./Signup.css";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      await createUserWithEmailAndPassword(auth, email, password);

      alert("Account created successfully!");
      navigate("/login");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-glow signup-glow-one"></div>
      <div className="signup-glow signup-glow-two"></div>

      <div className="signup-container">
        <div className="signup-left">
          <span className="signup-tag">JOIN THE COMMUNITY</span>

          <h1>
            Create your
            <br />
            own <span>space.</span>
          </h1>

          <p>
            Every great journey begins with a single step.
            Create your account and be part of this journey.
          </p>

          <div className="signup-art">
            <div className="signup-orbit orbit-one"></div>
            <div className="signup-orbit orbit-two"></div>
            <div className="signup-orbit orbit-three"></div>
            <div className="signup-center">K<span>.</span></div>
            <div className="signup-star star-one">✦</div>
            <div className="signup-star star-two">✧</div>
          </div>

          <div className="signup-left-footer">
            <span>START SOMETHING NEW</span>
            <span>© 2026 KARTHIKA</span>
          </div>
        </div>

        <div className="signup-right">
          <div className="signup-top">
            <div className="signup-logo">K<span>.</span></div>
            <span className="signup-secure">✦ CREATE ACCOUNT</span>
          </div>

          <div className="signup-heading">
            <span className="signup-small-title">GET STARTED</span>
            <h2>Create account</h2>
            <p>Fill in your details to get started.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="signup-input-group">
              <label>Email address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="signup-input-group">
              <label>Password</label>
              <div className="signup-password">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            <div className="signup-input-group">
              <label>Confirm password</label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {error && <div className="signup-error">{error}</div>}

            <button
              type="submit"
              className="signup-submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
              <span>↗</span>
            </button>
          </form>

          <div className="signup-login">
            Already have an account?
            <button onClick={() => navigate("/login")}>
              Sign in
            </button>
          </div>

          <div className="signup-bottom">
            <span>✦</span> YOUR JOURNEY STARTS HERE
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
