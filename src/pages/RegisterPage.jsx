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

const RegisterPage = () => {
  const [username, setUsername] = React.useState('');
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

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      setIsSubmitting(false);
      return;
    }

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        setStatus(attempt === 1 ? 'Creating account...' : `Backend starting up... retrying (${attempt}/3)`);
        // Step 1: create account
        await API.post('/auth/register', { username, password });

        // Step 2: immediately log in
        const loginRes = await API.post('/auth/login', { username, password });
        localStorage.setItem('token', loginRes.data.access_token);
        if (loginRes.data.display_name) localStorage.setItem('display_name', loginRes.data.display_name);
        if (loginRes.data.user_id) localStorage.setItem('user_id', String(loginRes.data.user_id));
        if (loginRes.data.email) localStorage.setItem('user_email', loginRes.data.email);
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
        title="Join TaskForge"
        subtitle="Create your account to get started"
        buttonText="Sign Up"
        onSubmit={handleSubmit}
        error={error}
        status={status}
        isSubmitting={isSubmitting}
        footerText="Already have an account?"
        footerLinkText="Sign in"
        footerLinkTo="/login"
      >
        <div className="space-y-1">
          <label htmlFor="username" className="text-xs font-medium text-slate-700 dark:text-slate-300">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="choose_a_username"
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
          <p className="text-xs text-slate-400">Must be at least 8 characters</p>
        </div>
      </AuthForm>
    </div>
  );
};

export default RegisterPage;
