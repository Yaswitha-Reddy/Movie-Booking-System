import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Film, Ticket, User, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ fixed = true }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  return (
    <nav className={fixed ? 'navbar' : 'navbar navbar-static'}>
      {/* Brand */}
      <Link to="/" className="navbar-brand">
        <Film size={22} color="#e11d48" />
        Cine<span>Book</span>
      </Link>

      {/* Desktop Links */}
      <div className="navbar-links" style={{ display: 'flex'}}>
        <Link to="/" className={isActive('/')}>Home</Link>
        <Link to="/movies" className={isActive('/movies')}>Movies</Link>
        {user ? (
          <>
            <Link to="/bookings" className={isActive('/bookings')}>My Bookings</Link>
            {user.role === 'admin' && (
              <Link to="/admin" className={isActive('/admin')}
                style={{ color: 'var(--red-400)' }}>Admin</Link>
            )}
            <div style={{ width: 1, background: 'rgba(255,255,255,0.1)', margin: '0 0.5rem' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link to="/profile" style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                color: 'var(--gray-300)', textDecoration: 'none', padding: '0.4rem 0.75rem',
                borderRadius: '0.4rem', fontSize: '0.9rem', fontWeight: 500,
                transition: 'color 0.2s'
              }}>
                <User size={16} />
                {user.name.split(' ')[0]}
              </Link>
              <button onClick={handleLogout} className="btn btn-sm"
                style={{ background: 'rgba(225,29,72,0.15)', color: 'var(--red-400)', border: '1px solid rgba(225,29,72,0.25)', gap: '0.4rem' }}>
                <LogOut size={14} /> Logout
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className={isActive('/login')}>Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm" style={{ marginLeft: '0.5rem' }}>
              <Ticket size={14} /> Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
