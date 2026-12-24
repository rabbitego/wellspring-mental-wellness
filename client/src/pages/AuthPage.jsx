import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, AlertCircle } from 'lucide-react';
import { loginUser, registerUser, clearAuthError } from '../store/slices/authSlice';

export default function AuthPage({ mode = 'login' }) {
  const isRegister = mode === 'register';
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    wellnessGoal: '',
  });

  useEffect(() => {
    dispatch(clearAuthError());
  }, [mode, dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      const dest = location.state?.from?.pathname || '/dashboard';
      navigate(dest, { replace: true });
    }
  }, [isAuthenticated, navigate, location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isRegister) {
      const res = await dispatch(registerUser(form));
      if (registerUser.fulfilled.match(res)) navigate('/dashboard');
    } else {
      const res = await dispatch(loginUser({ email: form.email, password: form.password }));
      if (loginUser.fulfilled.match(res)) navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-linen paper-grain">
      {/* Left editorial calm panel */}
      <div className="hidden lg:flex lg:col-span-5 relative bg-pine-dark text-paper p-12 flex-col justify-between overflow-hidden">
        <img
          src="/images/sleeping.jpg"
          alt="Calm night"
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pine-dark/70 via-pine-dark/65 to-pine-dark/95" />

        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-paper/15 backdrop-blur flex items-center justify-center p-1.5">
              <img
                src="/images/logo.png"
                alt="Wellspring"
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
            <span className="font-editorial text-2xl">Wellspring</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre-soft">
            A Gentle Reminder
          </p>
          <blockquote className="font-editorial text-4xl leading-[1.12] italic">
            “Healing rarely happens in a straight line. Checking in honestly is already progress.”
          </blockquote>
          <p className="text-sm text-paper/70 max-w-sm leading-relaxed">
            Your mood check-ins, private journals, and conversations with Sage stay tied safely
            to your personal account.
          </p>
        </div>

        <p className="relative z-10 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45">
          Secured with JWT & bcrypt
        </p>
      </div>

      {/* Right form panel */}
      <div className="lg:col-span-7 flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to home
          </Link>

          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-card p-7 sm:p-9"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pine mb-1">
              {isRegister ? 'Create Account' : 'Welcome Back'}
            </p>
            <h1 className="font-editorial text-4xl text-ink leading-tight">
              {isRegister ? 'Start your quieter routine.' : 'Pick up where you left off.'}
            </h1>
            <p className="text-sm text-ink-soft mt-1.5 mb-6">
              {isRegister
                ? 'Free forever for journaling, mood tracking, breathing guides, and AI chat.'
                : 'Sign in to view your journal, mood trends, and saved Sage conversations.'}
            </p>

            {error && (
              <div className="mb-5 p-3.5 rounded-xl bg-clay-soft border border-clay/25 flex items-start gap-2.5 text-sm text-clay-dark">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegister && (
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1.5">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Aarav"
                    className="w-full px-4 py-2.5 rounded-xl bg-linen border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine focus:ring-2 focus:ring-pine/15 transition-all"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-ink-soft mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-linen border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine focus:ring-2 focus:ring-pine/15 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-soft mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder={isRegister ? 'At least 6 characters' : 'Your password'}
                  className="w-full px-4 py-2.5 rounded-xl bg-linen border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine focus:ring-2 focus:ring-pine/15 transition-all"
                />
              </div>

              {isRegister && (
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1.5">
                    What brings you here? <span className="text-ink-muted font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={form.wellnessGoal}
                    onChange={(e) => setForm({ ...form, wellnessGoal: e.target.value })}
                    placeholder="e.g. Better sleep, calmer evenings, daily reflection"
                    className="w-full px-4 py-2.5 rounded-xl bg-linen border border-stoneLine text-sm text-ink focus:outline-none focus:border-pine focus:ring-2 focus:ring-pine/15 transition-all"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-pine text-paper text-sm font-semibold hover:bg-pine-dark disabled:opacity-60 transition-all shadow-sm"
              >
                {loading
                  ? isRegister
                    ? 'Creating your space…'
                    : 'Signing in…'
                  : isRegister
                  ? 'Create account'
                  : 'Sign in'}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <p className="text-center text-xs text-ink-muted mt-6">
              {isRegister ? 'Already have an account? ' : 'New to Wellspring? '}
              <Link
                to={isRegister ? '/login' : '/register'}
                className="text-pine font-semibold hover:underline"
              >
                {isRegister ? 'Sign in' : 'Create one'}
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
