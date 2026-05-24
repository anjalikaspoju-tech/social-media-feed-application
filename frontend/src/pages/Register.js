import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      if (res.ok) {
        alert('Node Registered successfully! Please authenticate.');
        navigate('/login');
      } else {
        const data = await res.json();
        setError(data.message);
      }
    } catch {
      setError('Connection failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Node Initialization</h2>
        {error && <p style={{ color: '#ff007f' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group"><input type="text" placeholder="Operator Name" onChange={e => setName(e.target.value)} required /></div>
          <div className="form-group"><input type="email" placeholder="System Email" onChange={e => setEmail(e.target.value)} required /></div>
          <div className="form-group"><input type="password" placeholder="Secure Password" onChange={e => setPassword(e.target.value)} required /></div>
          <button type="submit" className="btn-cyber" style={{ width: '100%' }}>Initialize Node</button>
        </form>
        <p style={{ marginTop: '15px', fontSize: '13px' }}>Linked Node exists? <Link to="/login" style={{ color: '#00f2fe' }}>Login</Link></p>
      </div>
    </div>
  );
}

export default Register;