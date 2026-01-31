import React, { useState } from "react";
import { getUsers } from "../utils/auth";

export default function ForgotPassword() {
  const [username, setUsername] = useState("");
  const [foundPass, setFoundPass] = useState("");

  const handleFind = () => {
    const users = getUsers();
    const user = users.find(u => u.username === username);

    if (user) {
      setFoundPass(user.password);
    } else {
      setFoundPass("User not found");
    }
  };

  return (
    <div className="auth-container">
      <h1>Forgot Password</h1>

      <input
        type="text"
        placeholder="Enter username"
        onChange={e => setUsername(e.target.value)}
      />

      <button className="glow-btn" onClick={handleFind}>
        Recover Password
      </button>

      {foundPass && <p>Your Password: {foundPass}</p>}
    </div>
  );
}
