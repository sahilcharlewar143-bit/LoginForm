import React, { useState } from 'react';
import './App.css';
import LoginForm from './LoginForm';
import AboutPage from './AboutPage';

const validCredentials = {
  username: 'admin',
  password: 'password',
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleAuth = (usernameInput, password) => {
    if (usernameInput === validCredentials.username && password === validCredentials.password) {
      setErrorMessage('');
      setUsername(usernameInput);
      setIsAuthenticated(true);
    } else {
      setErrorMessage('Invalid username or password. Use admin / password.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setErrorMessage('');
  };

  return (
    <div className="App">
      <div className="app-shell">
        {isAuthenticated ? (
          <AboutPage userName={username} onLogout={handleLogout} />
        ) : (
          <LoginForm onAuth={handleAuth} errorMessage={errorMessage} />
        )}
      </div>
    </div>
  );
}

export default App;
