import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Star, Clock, Globe } from 'lucide-react';
import api from '../../lib/api';

const GENRES = ['Action', 'Drama', 'Comedy', 'Thriller', 'Horror', 'Sci-Fi', 'Romance', 'Adventure', 'Animation', 'Crime', 'Fantasy', 'Mystery'];
const LANGUAGES = ['English', 'Hindi', 'Tamil', 'Telugu', 'Malayalam', 'Kannada', 'Bengali', 'Marathi'];

const empty = { title: '', description: '', duration: '', genre: [], language: 'English', rating: '', poster: '', director: '', releaseDate: '', status: 'now_showing' };

const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
    <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
        <h2 className="text-white font-bold text-lg">{title}</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800 transition-colors"><X size={18} /></button>
      </div>
      <div className="p-6">{children}</div>
    </div>
  </div>
);

const Field = ({ label, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-gray-400 text-xs font-semibold uppercase tracking-wide">{label}</label>
    {children}
  </div>
);

const inputCls = "bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 w-full placeholder-gray-600";

const AdminMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/movies?limit=100');
    setMovies(data.movies || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { setForm(empty); setEditing(null); setError(''); setModal(true); };
  const openEdit = (m) => { setForm({ ...m, genre: m.genre || [], releaseDate: m.releaseDate ? m.releaseDate.split('T')[0] : '' }); setEditing(m._id); setError(''); setModal(true); };
  const closeModal = () => setModal(false);

  const handleGenreToggle = (g) => setForm(f => ({ ...f, genre: f.genre.includes(g) ? f.genre.filter(x => x !== g) : [...f.genre, g] }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.duration) { setError('Title, description and duration are required.'); return; }
    setSaving(true);
    try {
      if (editing) await api.put(`/movies/${editing}`, form);
      else await api.post('/movies', form);
      closeModal();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this movie?')) return;
    await api.delete(`/movies/${id}`);
    load();
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Movies</h1>
          <p className="text-gray-400 text-sm mt-0.5">{movies.length} movies in database</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-lg shadow-red-600/30">
          <Plus size={16} /> Add Movie
        </button>
      </div>

      {loading ? (
        <div className="text-gray-500 text-sm">Loading...</div>
      ) : movies.length === 0 ? (
        <div className="text-center py-20 text-gray-600">
          <div className="text-5xl mb-3">🎬</div>
          <div className="font-semibold text-lg text-gray-500">No movies yet</div>
          <div className="text-sm mt-1">Click "Add Movie" to get started</div>
        </div>
      ) : (
        <div className="grid gap-3">
          {movies.map(m => (
            <div key={m._id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center gap-4 hover:border-gray-700 transition-colors">
              <div className="w-12 h-16 rounded-lg bg-gray-800 flex-shrink-0 overflow-hidden">
                {m.poster ? <img src={m.poster} alt={m.title} className="w-full h-full object-cover" onError={e => e.target.style.display='none'} /> : <div className="w-full h-full flex items-center justify-center text-gray-600 text-lg">🎬</div>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white font-bold text-sm truncate">{m.title}</div>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${m.status === 'now_showing' ? 'bg-green-900/60 text-green-400 border border-green-800' : 'bg-amber-900/60 text-amber-400 border border-amber-800'}`}>
                    {m.status === 'now_showing' ? 'Now Showing' : 'Coming Soon'}
                  </span>
                  <span className="text-gray-500 text-xs flex items-center gap-1"><Clock size={10} /> {m.duration} min</span>
                  <span className="text-gray-500 text-xs flex items-center gap-1"><Star size={10} className="text-yellow-500" /> {m.rating}</span>
                  <span className="text-gray-500 text-xs flex items-center gap-1"><Globe size={10} /> {m.language}</span>
                  {m.genre?.slice(0,2).map(g => <span key={g} className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded">{g}</span>)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => openEdit(m)} className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"><Pencil size={15} /></button>
                <button onClick={() => handleDelete(m._id)} className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-950/40 rounded-lg transition-colors"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <Modal title={editing ? 'Edit Movie' : 'Add New Movie'} onClose={closeModal}>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="bg-red-950/60 border border-red-800 text-red-400 text-sm rounded-lg px-4 py-2.5">{error}</div>}
            <div className="grid grid-cols-2 gap-4">
              <Field label="Title *">
                <input className={inputCls} placeholder="Movie title" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} />
              </Field>
              <Field label="Director">
                <input className={inputCls} placeholder="Director name" value={form.director} onChange={e => setForm(f => ({...f, director: e.target.value}))} />
              </Field>
            </div>
            <Field label="Description *">
              <textarea className={`${inputCls} h-20 resize-none`} placeholder="Movie synopsis..." value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))} />
            </Field>
            <div className="grid grid-cols-3 gap-4">
              <Field label="Duration (min) *">
                <input className={inputCls} type="number" placeholder="150" value={form.duration} onChange={e => setForm(f => ({...f, duration: e.target.value}))} />
              </Field>
              <Field label="Rating /10">
                <input className={inputCls} type="number" step="0.1" min="0" max="10" placeholder="8.5" value={form.rating} onChange={e => setForm(f => ({...f, rating: e.target.value}))} />
              </Field>
              <Field label="Release Date">
                <input className={inputCls} type="date" value={form.releaseDate} onChange={e => setForm(f => ({...f, releaseDate: e.target.value}))} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Language">
                <select className={inputCls} value={form.language} onChange={e => setForm(f => ({...f, language: e.target.value}))}>
                  {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </Field>
              <Field label="Status">
                <select className={inputCls} value={form.status} onChange={e => setForm(f => ({...f, status: e.target.value}))}>
                  <option value="now_showing">Now Showing</option>
                  <option value="coming_soon">Coming Soon</option>
                  <option value="ended">Ended</option>
                </select>
              </Field>
            </div>
            <Field label="Poster URL">
              <input className={inputCls} placeholder="https://..." value={form.poster} onChange={e => setForm(f => ({...f, poster: e.target.value}))} />
              {form.poster && <img src={form.poster} alt="preview" className="h-24 w-16 object-cover rounded-lg mt-1 border border-gray-700" onError={e=>e.target.style.display='none'} />}
            </Field>
            <Field label="Genre (select all that apply)">
              <div className="flex flex-wrap gap-2 mt-1">
                {GENRES.map(g => (
                  <button key={g} type="button" onClick={() => handleGenreToggle(g)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${form.genre.includes(g) ? 'bg-red-600 border-red-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500'}`}>
                    {g}
                  </button>
                ))}
              </div>
            </Field>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={closeModal} className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg py-2.5 text-sm font-semibold transition-colors">Cancel</button>
              <button type="submit" disabled={saving} className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-lg py-2.5 text-sm font-semibold transition-colors disabled:opacity-50">
                {saving ? 'Saving...' : editing ? 'Update Movie' : 'Add Movie'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default AdminMovies;
