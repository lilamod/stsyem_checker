import React, { useState } from "react";
import { signupUser  } from "../api";
import { useNavigate } from "react-router-dom";  // import useNavigate
import "../styles.css";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [username, setUserName] = useState("");
  const navigate = useNavigate();  // initialize navigate

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signupUser (email, password, username);
      setMessage("Signup successful! Redirecting to login...");
      setEmail("");
      setPassword("");
      setUserName("");
        navigate("/login");
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="auth-container">
      <h2>Signup</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="username"
          value={username}
          onChange={(e) => setUserName(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}
