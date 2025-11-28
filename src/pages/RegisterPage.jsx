import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { registerUser } from '../redux/authSlice';
import './LoginPage.css'; // Reutilizaremos los estilos del login

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser({ name, email, password }));
  };

  return (
    <div className="login-page">
      <div className="login-form-container">
        <div className="login-header">
          <img src="/logo.png" alt="LiveFlow Logo" className="login-logo" />
          <h2>Register</h2>
        </div>
        <p className="register-link">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name">Name</label>
            <input id="name" className="login-input" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input id="email" className="login-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input id="password" className="login-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="login-button" disabled={status === 'loading'}>
            {status === 'loading' ? 'Registering...' : 'Register'}
          </button>
          {error && <p className="login-error">{error}</p>}
        </form>
        <div className="login-footer">
          <p>Copyright © 2025 LiveFlow, LLC. "LiveFlow" is a trademark of LiveFlow, LLC.</p>
          <p><a href="#">Terms of Service</a> | <a href="#">Privacy Policy</a></p>
        </div>
      </div>
      <div className="login-illustration-container">
        <img src="/login-bg.png" alt="Illustration" className="login-illustration" />
      </div>
    </div>
  );
};

export default RegisterPage;