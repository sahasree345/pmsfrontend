import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

const SignIn = ({ users, onSignIn }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Find the user in the list
    const foundUser = users.find(user => user.email === email);

    if (foundUser && foundUser.password === password) {
      // User found and password matches
      console.log('User signed in:', email);
      onSignIn();
      navigate('/');
    } else {
      // No matching user found or password incorrect
      setMessage('Invalid email or password.');
    }
  };

  return (
    <div className="auth-container">
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="auth-btn">Sign In</button>
      </form>
      {message && <p className="auth-message">{message}</p>}
    </div>
  );
};

export default SignIn;