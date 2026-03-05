import React, { useState } from 'react';
import { LogIn, UserPlus } from 'lucide-react';
import { loginUser, registerUser } from '../services/db';
import './Login.css';

export default function Login({ onLogin }) {
    const [isRegistering, setIsRegistering] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError(null);

        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        try {
            let user;
            if (isRegistering) {
                user = registerUser(email, password);
            } else {
                user = loginUser(email, password);
            }
            onLogin(user);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="glass-panel login-container">
            <div className="login-header">
                <h1 className="gradient-text">{isRegistering ? 'Create Account' : 'Welcome Back'}</h1>
                <p>{isRegistering ? 'Sign up to start organizing your life' : 'Enter your details to access your tasks'}</p>
            </div>

            {error && <div className="error-msg">{error}</div>}

            <form className="login-form" onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        className="input-field"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        className="input-field"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type="submit" className="btn-primary login-btn">
                    {isRegistering ? (
                        <><UserPlus size={18} /> Sign Up</>
                    ) : (
                        <><LogIn size={18} /> Sign In</>
                    )}
                </button>
            </form>

            <div className="toggle-mode">
                {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
                <button type="button" onClick={() => {
                    setIsRegistering(!isRegistering);
                    setError(null);
                }}>
                    {isRegistering ? 'Sign in' : 'Register here'}
                </button>
            </div>
        </div>
    );
}
