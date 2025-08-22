import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/home.css';

export default function Home() {
  const nav = useNavigate();
  return (
    <div
      className="container"
      style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '-50px', 
      }}
    >
      <div className="blob b1"></div>
      <div className="blob b2"></div>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>Ratings Platform</h1>
      </div>
      <div
        className="animated-grid"
        style={{
          width: '100%',
          maxWidth: 1100,
          justifyContent: 'center',
          alignItems: 'center',
          display: 'grid',
        }}
      >
        <div className="card" style={{ textAlign: 'center' }}>
          <h2>System Administrator</h2>
          <p>Full control — add users, stores, view stats & lists with filters.</p>
          <a
            className="btn"
            role="button"
            tabIndex={0}
            onClick={() => nav('/admin')}
            style={{ cursor: 'pointer' }}
          >
            Go to Admin
          </a>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h2>Normal User</h2>
          <p>Sign up / Login, browse stores, submit & edit ratings (1-5).</p>
          <a
            className="btn"
            role="button"
            tabIndex={0}
            onClick={() => nav('/stores')}
            style={{ cursor: 'pointer' }}
          >
            Explore Stores
          </a>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h2>Store Owner</h2>
          <p>Login and view your store's ratings & average score.</p>
          <a
            className="btn"
            role="button"
            tabIndex={0}
            onClick={() => nav('/store-owner')}
            style={{ cursor: 'pointer' }}
          >
            Owner Dashboard
          </a>
        </div>
      </div>
      
      <div style={{ textAlign: 'center', marginTop: 22, display: 'flex', gap: '16px', justifyContent: 'center' }}>
        <button
          className="button-34"
          role="button"
          tabIndex={0}
          onClick={() => nav('/login')}
        >
          Login
        </button>
        <button
          className="button-34"
          role="button"
          tabIndex={0}
          onClick={() => nav('/signup')}
        >
           Signup
        </button>
      </div>
    </div>
  );
}