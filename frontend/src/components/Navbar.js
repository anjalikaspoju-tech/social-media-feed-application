import React from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">Cyber<span style={{ color: '#ff007f' }}>Feed</span>.</div>
      {token && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ color: '#00f2fe' }}>🌐 @{username}</span>
          <button onClick={handleLogout} className="btn-cyber" style={{ background: '#ff007f', color: '#fff' }}>Logout</button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;