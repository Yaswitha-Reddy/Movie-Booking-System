import { useEffect, useState } from 'react';
import { Plus, Trash2, X, Calendar, Clock, Film, Building2 } from 'lucide-react';
import api from '../../lib/api';

const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
    <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
        <h2 className="text-white font-bold text-lg">{title}</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800"><X size={18} /></button>
      </div>
      <div className="p-6">{children}</div>
    </div>
  </div>
);

const inputCls = "bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 w-full";
const Field = ({ label, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-gray-400 text-xs font-semibold uppercase tracking-wide">{label}</label>
    {children}
  </div>
);

const TIME_SLOTS = ['09:00 AM','10:30 AM','12:00 PM','01:30 PM','03:00 PM','04:30 PM','06:00 PM','07:30 PM','09:00 PM','10:30 PM'];

const AdminShows = () => {
  const [shows, setShows] = useState([]);
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ movie: '', theater: '', showDate: '', showTime: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    const [s, m, t] = await Promise.all([
      api.get('/shows').catch(() => ({ data: { shows: [] } })),
      api.get('/movies?limit=100').catch(() => ({ data: { movies: [] } })),
      api.get('/theaters').catch(() => ({ data: { theaters: [] } })),
    ]);
    setShows(s.data.shows || []);
    setMovies(m.data.movies || []);
    setTheaters(t.data.theaters || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.movie || !form.theater || !form.showDate || !form.showTime) { setError('All fields required.'); return; }
    setSaving(true);
    try {
      await api.post('/shows', form);
      setModal(false); setForm({ movie: '', theater: '', showDate: '', showTime: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Cancel this show?')) return;
    await api.delete(`/shows/${id}`); load();
  };

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '';

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Shows</h1>
          <p className="text-gray-400 text-sm mt-0.5">{shows.length} upcoming shows</p>
        </div>
        <button onClick={() => { setForm({ movie: '', theater: '', showDate: '', showTime: '' }); setError(''); setModal(true); }}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-lg shadow-red-600/30">
          <Plus size={16} /> Schedule Show
        </button>
      </div>

      {loading ? (
        <div className="text-gray-500 text-sm">Loading...</div>
      ) : shows.length === 0 ? (
        <div className="text-center py-20 text-gray-600">
          <div className="text-5xl mb-3">📅</div>
          <div className="font-semibold text-lg text-gray-500">No shows scheduled</div>
          <div className="text-sm mt-1">Add movies and theaters first, then schedule shows</div>
        </div>
      ) : (
        <div className="grid gap-3">
          {shows.map(s => (
            <div key={s._id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center gap-4 hover:border-gray-700 transition-colors">
              <div className="w-10 h-14 rounded-lg bg-gray-800 flex-shrink-0 overflow-hidden">
                {s.movie?.poster ? <img src={s.movie.poster} alt="" className="w-full h-full object-cover" onError={e=>e.target.style.display='none'}/> : <div className="w-full h-full flex items-center justify-center text-gray-600 text-lg">🎬</div>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white font-bold text-sm">{s.movie?.title || 'Unknown Movie'}</div>
                <div className="flex items-center gap-3 mt-1 text-gray-400 text-xs flex-wrap">
                  <span className="flex items-center gap-1"><Building2 size={11} className="text-red-400"/> {s.theater?.name}</span>
                  <span className="flex items-center gap-1"><Calendar size={11} className="text-blue-400"/> {formatDate(s.showDate)}</span>
                  <span className="flex items-center gap-1"><Clock size={11} className="text-green-400"/> {s.showTime}</span>
                  <span className="text-gray-500">{s.bookedSeats?.length || 0} booked</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${s.status === 'scheduled' ? 'bg-green-900/60 text-green-400 border border-green-800' : 'bg-gray-800 text-gray-500 border border-gray-700'}`}>
                  {s.status}
                </span>
                <button onClick={() => handleDelete(s._id)} className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-950/40 rounded-lg transition-colors"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <Modal title="Schedule a Show" onClose={() => setModal(false)}>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="bg-red-950/60 border border-red-800 text-red-400 text-sm rounded-lg px-4 py-2.5">{error}</div>}
            <Field label="Movie *">
              <select className={inputCls} value={form.movie} onChange={e=>setForm(f=>({...f,movie:e.target.value}))}>
                <option value="">Select a movie...</option>
                {movies.map(m => <option key={m._id} value={m._id}>{m.title}</option>)}
              </select>
            </Field>
            <Field label="Theater *">
              <select className={inputCls} value={form.theater} onChange={e=>setForm(f=>({...f,theater:e.target.value}))}>
                <option value="">Select a theater...</option>
                {theaters.map(t => <option key={t._id} value={t._id}>{t.name} — {t.location}</option>)}
              </select>
            </Field>
            <Field label="Date *">
              <input className={inputCls} type="date" min={new Date().toISOString().split('T')[0]} value={form.showDate} onChange={e=>setForm(f=>({...f,showDate:e.target.value}))} />
            </Field>
            <Field label="Time Slot *">
              <div className="grid grid-cols-2 gap-2">
                {TIME_SLOTS.map(t => (
                  <button key={t} type="button" onClick={() => setForm(f=>({...f,showTime:t}))}
                    className={`py-2 rounded-lg text-sm font-semibold border transition-colors ${form.showTime === t ? 'bg-red-600 border-red-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500 hover:text-white'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </Field>
            <div className="flex gap-3 pt-1">
              <button type="button" onClick={() => setModal(false)} className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg py-2.5 text-sm font-semibold transition-colors">Cancel</button>
              <button type="submit" disabled={saving} className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-lg py-2.5 text-sm font-semibold transition-colors disabled:opacity-50">
                {saving ? 'Scheduling...' : 'Schedule Show'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default AdminShows;
