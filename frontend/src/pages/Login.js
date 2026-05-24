import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('username', data.username);
        navigate('/');
      } else {
        setError(data.message);
      }
    } catch {
      setError('Connection failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>System Core Login</h2>
        {error && <p style={{ color: '#ff007f' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group"><input type="email" placeholder="Access Email" onChange={e => setEmail(e.target.value)} required /></div>
          <div className="form-group"><input type="password" placeholder="Passcode" onChange={e => setPassword(e.target.value)} required /></div>
          <button type="submit" className="btn-cyber" style={{ width: '100%' }}>Authenticate</button>
        </form>
        <p style={{ marginTop: '15px', fontSize: '13px' }}>New operator? <Link to="/register" style={{ color: '#00f2fe' }}>Register Matrix Node</Link></p>
      </div>
    </div>
  );
}

export default Login;