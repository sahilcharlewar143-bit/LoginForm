import React, { useState } from 'react';

function LoginForm({ onAuth, errorMessage }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onAuth(username.trim(), password);
  };

  return (
    <div className="login-card">
      <div className="brand-bar">
        <span className="brand-mark">R</span>
        <span>Reactive Login</span>
      </div>

      <h1>Welcome Back</h1>
      <p className="subtitle">Sign in to explore the About page and learn more about this React form.</p>

      <form onSubmit={handleSubmit} className="login-form">
        <label>
          Username
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin"
            autoComplete="username"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
            autoComplete="current-password"
            required
          />
        </label>

        <button type="submit">Sign In</button>

        {errorMessage ? (
          <div className="error-text">{errorMessage}</div>
        ) : (
          <div className="hint-text">Hint: username <strong>admin</strong> / password <strong>password</strong></div>
        )}
      </form>
    </div>
  );
}

export default LoginForm;
