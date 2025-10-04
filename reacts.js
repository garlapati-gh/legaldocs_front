import React, { useState } from 'react';
import './App.css'; // We'll create this file next for styling

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevents the page from refreshing
    if (!email || !password) {
      alert('Please enter both email and password.');
      return;
    }
    console.log('Logging in with:', { email, password });
    alert(`Welcome back, ${email}!`);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Welcome Back!</h2>
        <p>Please sign in to continue.</p>
        
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>
        
        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>
        
        <div className="options">
          <a href="#" className="forgot-password">Forgot Password?</a>
        </div>
        
        <button type="submit" className="login-button">Login</button>
        
        <div className="signup-link">
          <p>Don't have an account? <a href="#">Sign Up</a></p>
        </div>
      </form>
    </div>
  );
}

export default App;