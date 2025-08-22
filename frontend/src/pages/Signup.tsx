import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "../styles/login.css"; 
export default function Signup() {
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  function validate() {
    if (name.length < 20 || name.length > 60) return 'Name must be 20-60 characters';
    if (address.length > 400) return 'Address too long';
    if (password.length < 8 || password.length > 16) return 'Password must be 8-16 chars';
    if (!/[A-Z]/.test(password) || !/[^A-Za-z0-9]/.test(password)) return 'Password must include uppercase and special char';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Email invalid';
    return '';
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr('');
    const v = validate(); if (v) return setErr(v);
    try {
      const res = await fetch('http://localhost:4000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, address, password })
      });
      const data = await res.json();
      if (!res.ok) return setErr(data.message || 'Signup failed');
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      nav('/stores');
    } catch (err: any) {
      setErr(err.message || 'Error');
    }
  }

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={submit}>
        <h2>Sign up</h2>
        {err && <div className="error">{err}</div>}
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" />
        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" />
        <label>Address</label>
        <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Your address" />
        <label>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Create a password" />
        <button className="login-btn" type="submit">Sign up</button>
        <div
          className="signup-link"
          onClick={() => nav("/login")}
        >
          Already have an account? <b>LOGIN</b>
        </div>
      </form>
    </div>
  );
}