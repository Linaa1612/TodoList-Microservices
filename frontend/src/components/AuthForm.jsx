
import { useState } from 'react';
import api from '../services/api';
import './AuthForm.css';

export default function AuthForm({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setLoading(true);

    try {
      if (isRegister) {
        await api.post('/auth/register', { email, password });

        setMessage({
          type: 'success',
          text: 'Account created successfully! You can now sign in.'
        });

        setIsRegister(false);
        setPassword('');
      } else {
        const res = await api.post('/auth/login', { email, password });

        localStorage.setItem('token', res.data.token);
        localStorage.setItem('userEmail', email);

        onLoginSuccess(email);
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Invalid credentials or server error';

      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsRegister(!isRegister);
    setMessage({ type: '', text: '' });
  };

  return (
    <main className="auth-page">
      <div className="auth-background-shape auth-shape-one"></div>
      <div className="auth-background-shape auth-shape-two"></div>

      <section className="auth-card">

        <div className="auth-brand">
          <div className="auth-logo">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
          </div>
          <span>Lina-TODO</span>
        </div>

        <div className="auth-heading">
          <span className="auth-eyebrow">
            {isRegister ? 'GET STARTED' : 'WELCOME'}
          </span>

          <h1>
            {isRegister ? 'Create your account' : 'Stay productive.'}
          </h1>

          <p>
            {isRegister
              ? 'Create an account and start organizing your tasks.'
              : 'Sign in to manage your tasks and achieve more.'}
          </p>
        </div>

        {message.text && (
          <div className={`auth-message auth-${message.type}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">

          <div className="auth-field">
            <label htmlFor="auth-email">Email address</label>

            <div className="auth-input-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>

              <input
                id="auth-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>

            <div className="auth-input-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>

              <input
                id="auth-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="auth-submit"
          >
            {loading
              ? 'Please wait...'
              : isRegister
                ? 'Create account'
                : 'Sign in'}

            {!loading && <span>→</span>}
          </button>
        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <p className="auth-switch">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}

          <button type="button" onClick={switchMode}>
            {isRegister ? 'Sign in' : 'Create account'}
          </button>
        </p>

        <div className="auth-footer">
          <span>Organize your day. Simplify your life.</span>
        </div>

      </section>
    </main>
  );
}
