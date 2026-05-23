import { Link } from 'react-router-dom';
import { Film, Star, Clock, Ticket, ChevronRight, Play, Zap, Shield, CreditCard } from 'lucide-react';
import Navbar from '../components/Navbar';

// Mock featured movies for the hero carousel / grid
const FEATURED_MOVIES = [
  { id: 1, title: 'Dune: Part Two', genre: 'Sci-Fi', rating: 8.5, duration: '166 min', img: 'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg', label: 'Now Showing' },
  { id: 2, title: 'Oppenheimer', genre: 'Drama', rating: 8.9, duration: '180 min', img: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', label: 'Now Showing' },
  { id: 3, title: 'Deadpool & Wolverine', genre: 'Action', rating: 7.8, duration: '128 min', img: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', label: 'Now Showing' },
  { id: 4, title: 'Interstellar', genre: 'Sci-Fi', rating: 8.7, duration: '169 min', img: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', label: 'Coming Soon' },
  { id: 5, title: 'Avatar 3', genre: 'Adventure', rating: 7.3, duration: '195 min', img: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg', label: 'Coming Soon' },
  { id: 6, title: 'The Batman 2', genre: 'Action', rating: 8.0, duration: '155 min', img: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg', label: 'Coming Soon' },
];

const FEATURES = [
  { icon: <Zap size={22} />, title: 'Instant Booking', desc: 'Confirm your seat in under 60 seconds — no waiting, no hassle.' },
  { icon: <Shield size={22} />, title: 'Secure Payments', desc: 'Industry-grade encryption keeps your payment data safe.' },
  { icon: <CreditCard size={22} />, title: 'Easy Refunds', desc: 'Cancel up to 2 hours before the show and get an instant refund.' },
];

const LandingPage = () => {
  return (
    <div>
      <Navbar />

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="container-max" style={{ width: '100%' }}>
          <div className="hero-content animate-fade-in-up">
            <div className="hero-tag">
              <Zap size={12} fill="currentColor" />
              Book smarter, watch better
            </div>
            <h1 className="hero-title">
              Your Cinema,<br />
              <span className="highlight">Your Way.</span>
            </h1>
            <p className="hero-desc">
              Browse 200+ movies, pick your perfect seat, and book instantly.
              Experience movies the way they were meant to be — on the big screen.
            </p>
            <div className="hero-actions">
              <Link to="/movies" className="btn btn-primary btn-lg">
                <Ticket size={18} /> Browse Movies
              </Link>
              <Link to="/register" className="btn btn-lg"
                style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
                <Play size={16} fill="currentColor" /> Watch Trailer
              </Link>
            </div>
            <div className="hero-stats">
              {[['200+', 'Movies'], ['50+', 'Theaters'], ['1M+', 'Happy Users'], ['4.8★', 'App Rating']].map(([val, label]) => (
                <div key={label}>
                  <div className="hero-stat-value">{val}</div>
                  <div className="hero-stat-label">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating poster strip on right */}
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: '42%',
          overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 0,
          maskImage: 'linear-gradient(to left, black 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to left, black 60%, transparent 100%)',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', padding: '2rem', paddingTop: '5rem', opacity: 0.6 }}>
            {FEATURED_MOVIES.map((m) => (
              <div key={m.id} style={{ borderRadius: '0.75rem', overflow: 'hidden', aspectRatio: '2/3', background: '#1f1f1f' }}>
                <img src={m.img} alt={m.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Now Showing ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container-max">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
            <div>
              <div className="section-tag">🎬 Now Showing</div>
              <h2 className="section-title">Trending This Week</h2>
              <p className="section-subtitle">Hot picks everyone's watching right now</p>
            </div>
            <Link to="/movies" className="btn btn-outline btn-sm">
              View All <ChevronRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.25rem' }}>
            {FEATURED_MOVIES.filter(m => m.label === 'Now Showing').map((movie) => (
              <Link to={`/movies/${movie.id}`} key={movie.id} style={{ textDecoration: 'none' }}>
                <div className="movie-card">
                  <div className="movie-card-img-wrap">
                    <img src={movie.img} alt={movie.title}
                      onError={(e) => {
                        e.target.parentElement.style.background = 'linear-gradient(135deg, #1f2937, #111827)';
                        e.target.style.display = 'none';
                      }} />
                    <div className="movie-rating">
                      <Star size={10} fill="#fbbf24" /> {movie.rating}
                    </div>
                    <div className="movie-card-overlay">
                      <button className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                        <Ticket size={13} /> Book Now
                      </button>
                    </div>
                  </div>
                  <div className="movie-card-body">
                    <div className="movie-card-title">{movie.title}</div>
                    <div className="movie-card-meta">
                      <span className="badge badge-red">{movie.genre}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Clock size={11} /> {movie.duration}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Coming Soon ── */}
      <section style={{ padding: '0 0 5rem', background: 'var(--gray-50)' }}>
        <div className="container-max" style={{ paddingTop: '4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
            <div>
              <div className="section-tag">📅 Coming Soon</div>
              <h2 className="section-title">New Releases Ahead</h2>
              <p className="section-subtitle">Mark your calendar for these blockbusters</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.25rem' }}>
            {FEATURED_MOVIES.filter(m => m.label === 'Coming Soon').map((movie) => (
              <div key={movie.id} className="movie-card" style={{ opacity: 0.9 }}>
                <div className="movie-card-img-wrap">
                  <img src={movie.img} alt={movie.title}
                    onError={(e) => {
                      e.target.parentElement.style.background = 'linear-gradient(135deg, #1f2937, #111827)';
                      e.target.style.display = 'none';
                    }} />
                  <div className="movie-rating"><Star size={10} fill="#fbbf24" /> {movie.rating}</div>
                  <div style={{
                    position: 'absolute', top: '0.75rem', left: '0.75rem',
                    background: 'var(--red-600)', color: '#fff',
                    padding: '0.2rem 0.6rem', borderRadius: '0.3rem', fontSize: '0.7rem', fontWeight: 700
                  }}>SOON</div>
                </div>
                <div className="movie-card-body">
                  <div className="movie-card-title">{movie.title}</div>
                  <div className="movie-card-meta">
                    <span className="badge badge-gray">{movie.genre}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      <Clock size={11} /> {movie.duration}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why CineBook ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container-max" style={{ textAlign: 'center' }}>
          <div className="section-tag" style={{ margin: '0 auto 0.75rem' }}>✨ Why CineBook</div>
          <h2 className="section-title">Built for Movie Lovers</h2>
          <p className="section-subtitle" style={{ marginBottom: '3rem' }}>Everything you need for a perfect movie night</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {FEATURES.map((f) => (
              <div key={f.title} style={{
                padding: '2rem',
                borderRadius: '1rem',
                border: '1px solid var(--gray-100)',
                background: '#fff',
                textAlign: 'left',
                boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.05)'; }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: '0.75rem',
                  background: 'var(--red-50)', color: 'var(--red-600)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1rem',
                }}>{f.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.5rem', color: 'var(--gray-900)' }}>{f.title}</h3>
                <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section style={{ padding: '0 0 6rem' }}>
        <div className="container-max">
          <div style={{
            background: 'linear-gradient(135deg, var(--gray-900) 0%, #1a0a0a 50%, var(--red-900) 100%)',
            borderRadius: '1.5rem',
            padding: '4rem 3rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(circle at 50% 50%, rgba(225,29,72,0.2) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <Film size={40} color="var(--red-500)" style={{ marginBottom: '1rem' }} />
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', marginBottom: '0.75rem' }}>
              Ready for your next movie night?
            </h2>
            <p style={{ color: 'var(--gray-400)', marginBottom: '2rem', fontSize: '1rem' }}>
              Join over 1 million movie lovers who book with CineBook
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/register" className="btn btn-primary btn-lg">Create Free Account</Link>
              <Link to="/movies" className="btn btn-lg"
                style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}>
                Explore Movies
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container-max">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <div className="footer-brand"><Film size={18} style={{ display: 'inline', marginRight: 6 }} />Cine<span>Book</span></div>
              <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', maxWidth: 260 }}>Your one-stop destination for movie ticket booking.</p>
            </div>
            <div style={{ display: 'flex', gap: '3rem' }}>
              {[['Quick Links', ['Home', 'Movies', 'Login', 'Register']], ['Support', ['FAQ', 'Contact', 'Refunds', 'Privacy']]].map(([title, links]) => (
                <div key={title}>
                  <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.9rem' }}>{title}</h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {links.map(l => <li key={l}><a href="#" style={{ color: 'var(--gray-500)', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = 'var(--gray-500)'}>{l}</a></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.5rem', textAlign: 'center', fontSize: '0.8rem' }}>
            © 2025 CineBook. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
