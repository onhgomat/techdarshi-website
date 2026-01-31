import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUsers, saveUsers } from "../utils/auth";
import "../styles/app.css";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    const users = getUsers();

    // Check if username already exists
    const existing = users.find(u => u.username === username);

    if (existing) {
      alert("Username already exists. Choose a different one.");
      return;
    }

    users.push({ username, password });
    saveUsers(users);

    alert("Signup successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <h1>Sign Up</h1>

      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="Username"
          required
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          required
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="glow-btn">Create Account</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
