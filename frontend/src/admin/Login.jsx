import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import api from '../services/api';
import Button from '../components/Button';
import Logo from '../components/Logo';
import useContent from '../hooks/useContent';

const AdminLogin = () => {
  const { global } = useContent();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const done = (data) => {
    localStorage.setItem('adminInfo', JSON.stringify(data));
    navigate('/admin/dashboard');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      done(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Sign-in failed. Check your email and password.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-mnblush via-white to-[#ffe9d6] px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center"><Logo global={global} /></div>
        <div className="rounded-[28px] bg-white p-6 shadow-[0_20px_60px_-20px_rgba(255,45,135,.35)] ring-1 ring-mnline md:p-8">
          <h1 className="text-center text-3xl font-black text-text-primary">Admin sign in</h1>
          <p className="mt-1 text-center text-text-secondary">Edit your website from here.</p>
          {error && <div role="alert" className="mt-5 rounded-2xl bg-red-50 p-3 text-center font-semibold text-red-700">{error}</div>}
          <form onSubmit={handleLogin} className="mt-6 grid gap-4">
            <label className="adm-label">Email
              <input className="adm-input" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label className="adm-label">Password
              <input className="adm-input" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>
            <Button type="submit" className="mt-2 w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
          </form>
          <div className="my-6 flex items-center gap-3 text-sm text-text-secondary">
            <span className="h-px flex-1 bg-mnline" />or<span className="h-px flex-1 bg-mnline" />
          </div>
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={async (res) => {
                try {
                  const { data } = await api.post('/auth/google', { token: res.credential });
                  done(data);
                } catch (err) {
                  setError(err.response?.data?.message || 'Google sign-in failed');
                }
              }}
              onError={() => setError('Google sign-in failed')}
            />
          </div>
        </div>
        <Link to="/" className="mt-6 block text-center font-semibold text-mnpink">← Back to the website</Link>
      </div>
    </div>
  );
};

export default AdminLogin;
