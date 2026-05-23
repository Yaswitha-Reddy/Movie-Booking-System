import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../lib/api';
import { Film, MapPin, Plus, Trash2, Save, Building2, Clapperboard, Ticket } from 'lucide-react';

const emptyMovie = {
  title: '',
  description: '',
  duration: '',
  genre: '',
  language: 'English',
  rating: '0',
  poster: '',
  trailer: '',
  releaseDate: '',
  director: '',
  status: 'now_showing',
  isActive: true,
};

const emptyTheater = {
  name: '',
  location: '',
  totalRows: '10',
  leftSeats: '5',
  rightSeats: '5',
  aisleGap: '2',
  recliners: '1',
  premiumRows: '2',
  standardPrice: '150',
  premiumPrice: '250',
  reclinerPrice: '400',
  isActive: true,
};

const AdminDashboard = () => {
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [movieForm, setMovieForm] = useState(emptyMovie);
  const [theaterForm, setTheaterForm] = useState(emptyTheater);
  const [loading, setLoading] = useState(true);
  const [savingMovie, setSavingMovie] = useState(false);
  const [savingTheater, setSavingTheater] = useState(false);
  const [message, setMessage] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const [moviesRes, theatersRes] = await Promise.all([
        api.get('/admin/movies'),
        api.get('/admin/theaters'),
      ]);
      setMovies(moviesRes.data.movies || []);
      setTheaters(theatersRes.data.theaters || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleMovieChange = (event) => {
    const { name, value, type, checked } = event.target;
    setMovieForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleTheaterChange = (event) => {
    const { name, value, type, checked } = event.target;
    setTheaterForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const saveMovie = async (event) => {
    event.preventDefault();
    setSavingMovie(true);
    setMessage('');
    try {
      await api.post('/admin/movies', movieForm);
      setMovieForm(emptyMovie);
      await loadData();
      setMessage('Movie added successfully.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to save movie.');
    } finally {
      setSavingMovie(false);
    }
  };

  const saveTheater = async (event) => {
    event.preventDefault();
    setSavingTheater(true);
    setMessage('');
    try {
      await api.post('/admin/theaters', theaterForm);
      setTheaterForm(emptyTheater);
      await loadData();
      setMessage('Theater added successfully.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to save theater.');
    } finally {
      setSavingTheater(false);
    }
  };

  const deleteMovie = async (id) => {
    await api.delete(`/admin/movies/${id}`);
    await loadData();
  };

  const deleteTheater = async (id) => {
    await api.delete(`/admin/theaters/${id}`);
    await loadData();
  };

  const totalSeats = theaters.reduce((sum, theater) => {
    const perRow = (theater.leftSeats || 0) + (theater.rightSeats || 0) || theater.seatsPerRow || 0;
    return sum + (theater.totalRows || 0) * perRow;
  }, 0);

  return (
    <div>
      <Navbar />
      <main className="page-main admin-page">
        <div className="container-max">
          <section className="admin-hero card">
            <div>
              <div className="section-tag">Admin Console</div>
              <h1 className="admin-title">Manage movies, theaters, and seat layouts.</h1>
              <p className="admin-subtitle">Add or remove catalog items, tune theater capacity, and keep the booking flow up to date.</p>
            </div>
            <div className="admin-stats">
              <div className="admin-stat">
                <Film size={18} />
                <span>{movies.length} Movies</span>
              </div>
              <div className="admin-stat">
                <Building2 size={18} />
                <span>{theaters.length} Theaters</span>
              </div>
              <div className="admin-stat">
                <Ticket size={18} />
                <span>{totalSeats} Seats</span>
              </div>
            </div>
          </section>

          {message && <div className="alert alert-success admin-alert">{message}</div>}

          <div className="admin-grid">
            <section className="panel card">
              <div className="panel-header">
                <div>
                  <div className="panel-kicker">Catalog</div>
                  <h2>Movies</h2>
                </div>
                <Clapperboard size={20} color="var(--red-600)" />
              </div>

              <form className="stacked-form" onSubmit={saveMovie}>
                <div className="field-grid field-grid-2">
                  <label className="form-group">
                    <span className="form-label">Title</span>
                    <input className="form-input" name="title" value={movieForm.title} onChange={handleMovieChange} required />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Language</span>
                    <input className="form-input" name="language" value={movieForm.language} onChange={handleMovieChange} />
                  </label>
                </div>
                <label className="form-group">
                  <span className="form-label">Description</span>
                  <textarea className="form-input admin-textarea" name="description" value={movieForm.description} onChange={handleMovieChange} required />
                </label>
                <div className="field-grid field-grid-3">
                  <label className="form-group">
                    <span className="form-label">Duration</span>
                    <input className="form-input" type="number" name="duration" value={movieForm.duration} onChange={handleMovieChange} required />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Genre</span>
                    <input className="form-input" name="genre" value={movieForm.genre} onChange={handleMovieChange} placeholder="Action, Drama" />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Rating</span>
                    <input className="form-input" type="number" step="0.1" name="rating" value={movieForm.rating} onChange={handleMovieChange} />
                  </label>
                </div>
                <div className="field-grid field-grid-2">
                  <label className="form-group">
                    <span className="form-label">Poster URL</span>
                    <input className="form-input" name="poster" value={movieForm.poster} onChange={handleMovieChange} />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Trailer URL</span>
                    <input className="form-input" name="trailer" value={movieForm.trailer} onChange={handleMovieChange} />
                  </label>
                </div>
                <div className="field-grid field-grid-2">
                  <label className="form-group">
                    <span className="form-label">Release Date</span>
                    <input className="form-input" type="date" name="releaseDate" value={movieForm.releaseDate} onChange={handleMovieChange} />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Director</span>
                    <input className="form-input" name="director" value={movieForm.director} onChange={handleMovieChange} />
                  </label>
                </div>
                <div className="field-grid field-grid-2">
                  <label className="form-group">
                    <span className="form-label">Status</span>
                    <select className="form-input" name="status" value={movieForm.status} onChange={handleMovieChange}>
                      <option value="now_showing">Now Showing</option>
                      <option value="coming_soon">Coming Soon</option>
                      <option value="ended">Ended</option>
                    </select>
                  </label>
                  <label className="checkbox-row">
                    <input type="checkbox" name="isActive" checked={movieForm.isActive} onChange={handleMovieChange} />
                    Active movie
                  </label>
                </div>
                <button className="btn btn-primary" type="submit" disabled={savingMovie}>
                  <Plus size={16} /> {savingMovie ? 'Saving...' : 'Add Movie'}
                </button>
              </form>

              <div className="admin-list">
                {loading ? (
                  <div className="admin-empty">Loading movies...</div>
                ) : movies.length === 0 ? (
                  <div className="admin-empty">No movies yet.</div>
                ) : movies.map((movie) => (
                  <div key={movie._id} className="admin-list-item">
                    <div>
                      <strong>{movie.title}</strong>
                      <p>{movie.genre?.join(', ') || 'No genre set'} · {movie.duration} min</p>
                    </div>
                    <button className="icon-btn danger" type="button" onClick={() => deleteMovie(movie._id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel card">
              <div className="panel-header">
                <div>
                  <div className="panel-kicker">Venue</div>
                  <h2>Theaters</h2>
                </div>
                <MapPin size={20} color="var(--red-600)" />
              </div>

              <form className="stacked-form" onSubmit={saveTheater}>
                <div className="field-grid field-grid-2">
                  <label className="form-group">
                    <span className="form-label">Name</span>
                    <input className="form-input" name="name" value={theaterForm.name} onChange={handleTheaterChange} required />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Location</span>
                    <input className="form-input" name="location" value={theaterForm.location} onChange={handleTheaterChange} required />
                  </label>
                </div>
                <div className="field-grid field-grid-4">
                  <label className="form-group">
                    <span className="form-label">Rows</span>
                    <input className="form-input" type="number" name="totalRows" value={theaterForm.totalRows} onChange={handleTheaterChange} required />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Left Seats</span>
                    <input className="form-input" type="number" name="leftSeats" value={theaterForm.leftSeats} onChange={handleTheaterChange} required />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Right Seats</span>
                    <input className="form-input" type="number" name="rightSeats" value={theaterForm.rightSeats} onChange={handleTheaterChange} required />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Middle Gap</span>
                    <input className="form-input" type="number" name="aisleGap" value={theaterForm.aisleGap} onChange={handleTheaterChange} required />
                  </label>
                </div>
                <div className="field-grid field-grid-2">
                  <label className="form-group">
                    <span className="form-label">Recliner Rows</span>
                    <input className="form-input" type="number" name="recliners" value={theaterForm.recliners} onChange={handleTheaterChange} />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Premium Rows</span>
                    <input className="form-input" type="number" name="premiumRows" value={theaterForm.premiumRows} onChange={handleTheaterChange} />
                  </label>
                </div>
                <div className="field-grid field-grid-3">
                  <label className="form-group">
                    <span className="form-label">Standard Price</span>
                    <input className="form-input" type="number" name="standardPrice" value={theaterForm.standardPrice} onChange={handleTheaterChange} />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Premium Price</span>
                    <input className="form-input" type="number" name="premiumPrice" value={theaterForm.premiumPrice} onChange={handleTheaterChange} />
                  </label>
                  <label className="form-group">
                    <span className="form-label">Recliner Price</span>
                    <input className="form-input" type="number" name="reclinerPrice" value={theaterForm.reclinerPrice} onChange={handleTheaterChange} />
                  </label>
                </div>
                <label className="checkbox-row">
                  <input type="checkbox" name="isActive" checked={theaterForm.isActive} onChange={handleTheaterChange} />
                  Active theater
                </label>
                <button className="btn btn-primary" type="submit" disabled={savingTheater}>
                  <Save size={16} /> {savingTheater ? 'Saving...' : 'Add Theater'}
                </button>
              </form>

              <div className="admin-list">
                {loading ? (
                  <div className="admin-empty">Loading theaters...</div>
                ) : theaters.length === 0 ? (
                  <div className="admin-empty">No theaters yet.</div>
                ) : theaters.map((theater) => (
                  <div key={theater._id} className="admin-list-item">
                    <div>
                      <strong>{theater.name}</strong>
                      <p>
                        {theater.location} · {theater.totalRows} rows · L{theater.leftSeats || 0} | R{theater.rightSeats || 0}
                      </p>
                    </div>
                    <button className="icon-btn danger" type="button" onClick={() => deleteTheater(theater._id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
