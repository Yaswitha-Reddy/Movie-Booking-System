import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Film, AlertCircle, CheckCircle, X, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const result = await login(form.email, form.password);
    if (result.success) {
      navigate('/movies');
    } else {
      setServerError(result.message);
    }
  };

  return (
    <div className="auth-page">
      {/* Left Decorative Panel */}
      <div className="auth-left">
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(circle at 30% 50%, rgba(225,29,72,0.25) 0%, transparent 60%)'
        }} />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '4rem' }}>
            <Film size={28} color="#e11d48" />
            <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff' }}>Cine<span style={{ color: 'var(--red-400)' }}>Book</span></span>
          </Link>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#fff', lineHeight: 1.2, marginBottom: '1rem' }}>
            The best seat<br /><span style={{ color: 'var(--red-400)' }}>is still waiting.</span>
          </h2>
          <p style={{ color: 'var(--gray-400)', fontSize: '1rem', lineHeight: 1.7, maxWidth: 360 }}>
            Sign in to access your bookings, select your favourite seats, and experience movies like never before.
          </p>
          <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {['Instant seat booking', 'Real-time availability', 'Secure payments', 'Booking history'].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--gray-300)', fontSize: '0.9rem' }}>
                <CheckCircle size={16} color="var(--red-400)" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="auth-right" style={{ position: 'relative' }}>
        {/* Close / Back button */}
        <button
          onClick={() => navigate('/')}
          aria-label="Back to home"
          style={{
            position: 'absolute', top: '1.25rem', right: '1.25rem',
            background: 'var(--gray-100)', border: 'none', borderRadius: '50%',
            width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--gray-500)', transition: 'background 0.2s, color 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--gray-200)'; e.currentTarget.style.color = 'var(--gray-800)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--gray-100)'; e.currentTarget.style.color = 'var(--gray-500)'; }}
        >
          <X size={18} />
        </button>

        <div className="auth-card">
          {/* Brand + back link */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
            <button
              onClick={() => navigate(-1)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.3rem',
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--gray-400)', fontSize: '0.8rem', fontWeight: 500,
                padding: 0, transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--gray-700)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--gray-400)'}
            >
              <ArrowLeft size={14} /> Back
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Film size={20} color="#e11d48" />
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--gray-900)' }}>
                Cine<span style={{ color: 'var(--red-600)' }}>Book</span>
              </span>
            </div>
            <div style={{ width: 50 }} />{/* spacer to center brand */}
          </div>

          <h1 className="auth-title">Welcome back!</h1>
          <p className="auth-subtitle">Enter your email to sign in to your account</p>

          {/* Server Error */}
          {serverError && (
            <div className="alert alert-error" style={{ marginBottom: '1.25rem' }}>
              <AlertCircle size={16} /> {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {/* Email */}
              <div className="form-group">
                <label className="form-label" htmlFor="login-email">
                  <Mail size={13} style={{ display: 'inline', marginRight: 4 }} />Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  autoComplete="email"
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              {/* Password */}
              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="form-label" htmlFor="login-password">
                    <Lock size={13} style={{ display: 'inline', marginRight: 4 }} />Password
                  </label>
                  <a href="#" style={{ fontSize: '0.8rem', color: 'var(--red-600)', textDecoration: 'none', fontWeight: 500 }}>Forgot password?</a>
                </div>
                <div className="input-wrapper">
                  <input
                    id="login-password"
                    type={showPass ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={`form-input ${errors.password ? 'error' : ''}`}
                    autoComplete="current-password"
                  />
                  <button type="button" className="input-suffix-btn" onClick={() => setShowPass(!showPass)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}>
                    {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                id="login-submit-btn"
                disabled={loading}
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '0.5rem', height: '48px', fontSize: '1rem' }}
              >
                {loading ? <><div className="spinner" /> Signing in...</> : 'Sign In'}
              </button>
            </div>
          </form>

          <div className="divider">or</div>

          <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--gray-600)' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--red-600)', fontWeight: 700, textDecoration: 'none' }}>
              Create one free →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
