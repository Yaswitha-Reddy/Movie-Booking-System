import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Film, AlertCircle, CheckCircle, Check, X, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const passwordRules = [
  { label: 'At least 6 characters', test: (p) => p.length >= 6 },
  { label: 'Contains a letter', test: (p) => /[a-zA-Z]/.test(p) },
  { label: 'Contains a number', test: (p) => /\d/.test(p) },
];

const RegisterPage = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    else if (form.name.trim().length < 2) e.name = 'Name must be at least 2 characters';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (!form.confirmPassword) e.confirmPassword = 'Please confirm your password';
    else if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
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

    const result = await register(form.name.trim(), form.email, form.password);
    if (result.success) {
      navigate('/movies');
    } else {
      setServerError(result.message);
    }
  };

  return (
    <div className="auth-page">
      {/* Left Panel */}
      <div className="auth-left">
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(circle at 60% 40%, rgba(225,29,72,0.2) 0%, transparent 60%)'
        }} />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '4rem' }}>
            <Film size={28} color="#e11d48" />
            <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff' }}>Cine<span style={{ color: 'var(--red-400)' }}>Book</span></span>
          </Link>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#fff', lineHeight: 1.2, marginBottom: '1rem' }}>
            Your movie<br /><span style={{ color: 'var(--red-400)' }}>journey begins.</span>
          </h2>
          <p style={{ color: 'var(--gray-400)', fontSize: '1rem', lineHeight: 1.7, maxWidth: 360 }}>
            Create a free account and unlock access to hundreds of movies, exclusive shows, and real-time seat selection.
          </p>
          <div style={{
            marginTop: '3rem', padding: '1.5rem',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '1rem',
          }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', marginBottom: '0.25rem' }}>Free Forever</div>
            <div style={{ color: 'var(--gray-400)', fontSize: '0.9rem', marginBottom: '1rem' }}>No credit card required to sign up</div>
            {['Browse 200+ movies', 'Real-time seat maps', 'Instant booking confirmation', 'Full booking history'].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--gray-300)', fontSize: '0.9rem', marginBottom: '0.6rem' }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(225,29,72,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Check size={12} color="var(--red-400)" />
                </div>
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
            <div style={{ width: 50 }} />{/* spacer */}
          </div>

          <h1 className="auth-title">Create your account</h1>
          <p className="auth-subtitle">Fill in your details to get started for free</p>

          {serverError && (
            <div className="alert alert-error" style={{ marginBottom: '1.25rem' }}>
              <AlertCircle size={16} /> {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Name */}
              <div className="form-group">
                <label className="form-label" htmlFor="reg-name">
                  <User size={13} style={{ display: 'inline', marginRight: 4 }} />Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  autoComplete="name"
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              {/* Email */}
              <div className="form-group">
                <label className="form-label" htmlFor="reg-email">
                  <Mail size={13} style={{ display: 'inline', marginRight: 4 }} />Email Address
                </label>
                <input
                  id="reg-email"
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
                <label className="form-label" htmlFor="reg-password">
                  <Lock size={13} style={{ display: 'inline', marginRight: 4 }} />Password
                </label>
                <div className="input-wrapper">
                  <input
                    id="reg-password"
                    type={showPass ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Min. 6 characters"
                    className={`form-input ${errors.password ? 'error' : ''}`}
                    autoComplete="new-password"
                  />
                  <button type="button" className="input-suffix-btn" onClick={() => setShowPass(!showPass)}>
                    {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {errors.password && <span className="form-error">{errors.password}</span>}
                {/* Password strength hints */}
                {form.password && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginTop: '0.4rem' }}>
                    {passwordRules.map((r) => (
                      <div key={r.label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem',
                        color: r.test(form.password) ? '#16a34a' : 'var(--gray-400)' }}>
                        <CheckCircle size={12} />
                        {r.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="form-group">
                <label className="form-label" htmlFor="reg-confirm">
                  <Lock size={13} style={{ display: 'inline', marginRight: 4 }} />Confirm Password
                </label>
                <div className="input-wrapper">
                  <input
                    id="reg-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter password"
                    className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                    autoComplete="new-password"
                  />
                  <button type="button" className="input-suffix-btn" onClick={() => setShowConfirm(!showConfirm)}>
                    {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
              </div>

              <button
                type="submit"
                id="register-submit-btn"
                disabled={loading}
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '0.25rem', height: '48px', fontSize: '1rem' }}
              >
                {loading ? <><div className="spinner" /> Creating account...</> : 'Create Account →'}
              </button>
            </div>
          </form>

          <div className="divider">or</div>

          <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--gray-600)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--red-600)', fontWeight: 700, textDecoration: 'none' }}>
              Sign in →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
