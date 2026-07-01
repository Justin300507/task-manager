import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import API from '../api';
import LoadingSpinner from '../components/LoadingSpinner';

const parseError = (err) => {
  if (!err.response) return null;
  const detail = err.response?.data?.detail;
  if (!detail) return 'Something went wrong. Please try again.';
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) return detail.map(d => d.msg).join(', ');
  return 'Something went wrong. Please try again.';
};

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const LoginPage = () => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [status, setStatus] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatus('');
    setIsSubmitting(true);

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        setStatus(attempt === 1 ? 'Signing in...' : `Backend starting up... retrying (${attempt}/3)`);
        const res = await API.post('/auth/login', { username: email, password });
        localStorage.setItem('token', res.data.access_token);
        if (res.data.display_name) localStorage.setItem('display_name', res.data.display_name);
        if (res.data.user_id) localStorage.setItem('user_id', String(res.data.user_id));
        if (res.data.email) localStorage.setItem('user_email', res.data.email);
        navigate('/dashboard');
        return;
      } catch (err) {
        const msg = parseError(err);
        if (msg) { setError(msg); setIsSubmitting(false); return; }
        if (attempt < 3) { setStatus(`Backend starting up... retrying in 15s (${attempt}/3)`); await sleep(15000); }
      }
    }
    setError('Backend took too long. Wait 30 seconds then try again.');
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
      <AuthForm
        title="Welcome back"
        subtitle="Sign in to your account"
        buttonText="Sign In"
        onSubmit={handleSubmit}
        error={error}
        status={status}
        isSubmitting={isSubmitting}
        footerText="Don't have an account?"
        footerLinkText="Sign up"
        footerLinkTo="/register"
      >
        <div className="space-y-1">
          <label htmlFor="email" className="text-xs font-medium text-slate-700 dark:text-slate-300">Username</label>
          <input
            id="email"
            type="text"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="your_username"
            className="input"
            required
            disabled={isSubmitting}
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="password" className="text-xs font-medium text-slate-700 dark:text-slate-300">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            className="input"
            required
            disabled={isSubmitting}
          />
        </div>
      </AuthForm>
    </div>
  );
};

export default LoginPage;
