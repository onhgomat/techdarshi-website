import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUsers, setCurrentUser } from "../utils/auth";
import "../styles/app.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = getUsers();

    const user = users.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      setCurrentUser(user);
      navigate("/");
    } else {
      alert("Invalid username or password");
    }
  };

  const handleGuest = () => {
    setCurrentUser({ username: "Guest" });
    navigate("/");
  };

  return (
    <div className="auth-container">
      <h1>Login</h1>

      <form onSubmit={handleLogin}>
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

        <button className="glow-btn">Login</button>
      </form>

      <button className="ghost-btn" onClick={handleGuest}>
        Continue as Guest
      </button>

      <p><Link to="/forgot">Forgot Password?</Link></p>
      <p><Link to="/signup">Create account</Link></p>
    </div>
  );
}
