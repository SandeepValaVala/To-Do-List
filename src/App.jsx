import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Check local storage for an existing session on load
    const storedSession = localStorage.getItem('todo_session_user');
    if (storedSession) {
      try {
        setCurrentUser(JSON.parse(storedSession));
      } catch (e) {
        localStorage.removeItem('todo_session_user');
      }
    }
    setIsInitializing(false);
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    // Persist session
    localStorage.setItem('todo_session_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('todo_session_user');
  };

  if (isInitializing) {
    return <div className="app-container">Loading...</div>;
  }

  return (
    <div className="app-container">
      {!currentUser ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard user={currentUser} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
