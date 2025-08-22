import React, { useState } from "react";
import { AuthAPI } from "../api";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    try {
      const data = await AuthAPI.login(email, password);
      nav("/stores");
    } catch (err: any) {
      setError("Invalid email or password");
    }
  }

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>Login</h2>
        <label htmlFor="email">Username</label>
        <input
          id="email"
          type="email"
          placeholder="Type your username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Type your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="forgot" onClick={() => alert("Forgot password?")}>
          Forgot password?
        </div>
        <button className="login-btn" type="submit">
          LOGIN
        </button>
        {error && <div className="error">{error}</div>}
        <div
          className="signup-link"
          onClick={() => nav("/signup")}
        >
          Or Sign Up Using <b>SIGN UP</b>
        </div>
      </form>
    </div>
  );
}