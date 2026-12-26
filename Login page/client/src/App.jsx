import { useEffect, useState } from 'react';
import AlertMessage from './components/AlertMessage.jsx';
import AuthForm from './components/AuthForm.jsx';
import AuthTabs from './components/AuthTabs.jsx';
import DashboardCard from './components/DashboardCard.jsx';

const TOKEN_KEY = 'mern_login_token';

export default function App() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Check existing session on reload
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoading(false);
      return;
    }

    fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setMessage({ type: '', text: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setSubmitting(true);

    const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
    const payload =
      mode === 'login'
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage({ type: 'error', text: data.message || 'Something went wrong.' });
        return;
      }

      localStorage.setItem(TOKEN_KEY, data.token);
      setUser(data.user);
      setForm({ name: '', email: '', password: '' });
      setMessage({
        type: 'success',
        text: mode === 'login' ? 'Logged in successfully.' : 'Account created!',
      });
    } catch {
      setMessage({
        type: 'error',
        text: 'Cannot reach server. Make sure backend is running on port 5000.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    setMessage({ type: 'success', text: 'You have logged out.' });
  };

  if (loading) {
    return (
      <main className="page">
        <div className="card">
          <p className="muted">Checking session...</p>
        </div>
      </main>
    );
  }

  if (user) {
    return (
      <main className="page">
        <DashboardCard user={user} onLogout={handleLogout} />
      </main>
    );
  }

  return (
    <main className="page">
      <section className="card">
        <AuthTabs mode={mode} onSwitch={switchMode} />
        <h1>{mode === 'login' ? 'Sign In' : 'Create Account'}</h1>
        <p className="muted">
          {mode === 'login'
            ? 'Enter your credentials to continue.'
            : 'Register a new account stored in MongoDB.'}
        </p>
        <AlertMessage type={message.type} text={message.text} />
        <AuthForm
          mode={mode}
          form={form}
          submitting={submitting}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      </section>
    </main>
  );
}
