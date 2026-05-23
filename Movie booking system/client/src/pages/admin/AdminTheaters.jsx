import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, MapPin, Rows3, Armchair } from 'lucide-react';
import api from '../../lib/api';

const empty = {
  name: '', location: '', latitude: '', longitude: '',
  totalRows: 10, seatsPerRow: 14, recliners: 1, premiumRows: 2,
  prices: { standard: 150, premium: 250, recliner: 400 },
};

const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
    <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
        <h2 className="text-white font-bold text-lg">{title}</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800"><X size={18} /></button>
      </div>
      <div className="p-6">{children}</div>
    </div>
  </div>
);

const Field = ({ label, hint, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-gray-400 text-xs font-semibold uppercase tracking-wide">{label}</label>
    {children}
    {hint && <span className="text-gray-600 text-xs">{hint}</span>}
  </div>
);

const inputCls = "bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 w-full placeholder-gray-600";

const SEAT_TYPES = [
  { key: 'recliner', label: 'Recliner', color: 'text-red-400', bg: 'bg-red-950/40 border-red-800', icon: '🛋️' },
  { key: 'premium', label: 'Premium', color: 'text-amber-400', bg: 'bg-amber-950/40 border-amber-800', icon: '⭐' },
  { key: 'standard', label: 'Standard', color: 'text-gray-300', bg: 'bg-gray-800/60 border-gray-700', icon: '💺' },
];

const AdminTheaters = () => {
  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/theaters');
    setTheaters(data.theaters || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { setForm(empty); setEditing(null); setError(''); setModal(true); };
  const openEdit = (t) => {
    setForm({ ...t, latitude: t.latitude ?? '', longitude: t.longitude ?? '', prices: { ...empty.prices, ...t.prices } });
    setEditing(t._id); setError(''); setModal(true);
  };
  const closeModal = () => setModal(false);

  const setPrice = (type, val) => setForm(f => ({ ...f, prices: { ...f.prices, [type]: Number(val) } }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.location) { setError('Name and location are required.'); return; }
    setSaving(true);
    try {
      const payload = { ...form, latitude: form.latitude ? Number(form.latitude) : null, longitude: form.longitude ? Number(form.longitude) : null };
      if (editing) await api.put(`/theaters/${editing}`, payload);
      else await api.post('/theaters', payload);
      closeModal(); load();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this theater?')) return;
    await api.delete(`/theaters/${id}`); load();
  };

  // Seat layout preview
  const totalSeats = Number(form.totalRows) * Number(form.seatsPerRow);
  const recliners = Number(form.recliners);
  const premiumRows = Number(form.premiumRows);
  const standardRows = Number(form.totalRows) - recliners - premiumRows;

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Theaters</h1>
          <p className="text-gray-400 text-sm mt-0.5">{theaters.length} theaters configured</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-lg shadow-red-600/30">
          <Plus size={16} /> Add Theater
        </button>
      </div>

      {loading ? (
        <div className="text-gray-500 text-sm">Loading...</div>
      ) : theaters.length === 0 ? (
        <div className="text-center py-20 text-gray-600">
          <div className="text-5xl mb-3">🏛️</div>
          <div className="font-semibold text-lg text-gray-500">No theaters yet</div>
        </div>
      ) : (
        <div className="grid gap-3">
          {theaters.map(t => (
            <div key={t._id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="text-white font-bold text-base">{t.name}</div>
                  <div className="flex items-center gap-1.5 text-gray-400 text-sm mt-1">
                    <MapPin size={13} className="text-red-400 flex-shrink-0" /> {t.location}
                  </div>
                  <div className="flex items-center gap-4 mt-3 flex-wrap">
                    <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-700">
                      <Rows3 size={12} /> {t.totalRows} rows × {t.seatsPerRow} seats
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-700">
                      <Armchair size={12} /> {t.totalRows * t.seatsPerRow} total seats
                    </span>
                    {/* Prices */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-red-400 bg-red-950/40 border border-red-900 px-2.5 py-1 rounded-lg">🛋️ ₹{t.prices?.recliner}</span>
                      <span className="text-xs text-amber-400 bg-amber-950/40 border border-amber-900 px-2.5 py-1 rounded-lg">⭐ ₹{t.prices?.premium}</span>
                      <span className="text-xs text-gray-300 bg-gray-800 border border-gray-700 px-2.5 py-1 rounded-lg">💺 ₹{t.prices?.standard}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <button onClick={() => openEdit(t)} className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"><Pencil size={15} /></button>
                  <button onClick={() => handleDelete(t._id)} className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-950/40 rounded-lg transition-colors"><Trash2 size={15} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <Modal title={editing ? 'Edit Theater' : 'Add Theater'} onClose={closeModal}>
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <div className="bg-red-950/60 border border-red-800 text-red-400 text-sm rounded-lg px-4 py-2.5">{error}</div>}

            <div className="grid grid-cols-2 gap-4">
              <Field label="Theater Name *">
                <input className={inputCls} placeholder="PVR Cinemas" value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} />
              </Field>
              <Field label="Location / Address *">
                <input className={inputCls} placeholder="Phoenix Mall, Bangalore" value={form.location} onChange={e => setForm(f=>({...f,location:e.target.value}))} />
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Latitude" hint="For distance calculation (optional)">
                <input className={inputCls} type="number" step="any" placeholder="12.9716" value={form.latitude} onChange={e => setForm(f=>({...f,latitude:e.target.value}))} />
              </Field>
              <Field label="Longitude" hint="e.g. 77.5946 for Bangalore">
                <input className={inputCls} type="number" step="any" placeholder="77.5946" value={form.longitude} onChange={e => setForm(f=>({...f,longitude:e.target.value}))} />
              </Field>
            </div>

            {/* Seat Layout */}
            <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
              <div className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
                <Armchair size={15} className="text-red-400" /> Seat Layout Configuration
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <Field label="Total Rows (seats from front to back)">
                  <input className={inputCls} type="number" min="2" max="26" value={form.totalRows} onChange={e=>setForm(f=>({...f,totalRows:Number(e.target.value)}))} />
                </Field>
                <Field label="Seats Per Row (seats per row)">
                  <input className={inputCls} type="number" min="5" max="30" value={form.seatsPerRow} onChange={e=>setForm(f=>({...f,seatsPerRow:Number(e.target.value)}))} />
                </Field>
                <Field label="Recliner Rows (front rows)" hint="Counted from front row A">
                  <input className={inputCls} type="number" min="0" max="5" value={form.recliners} onChange={e=>setForm(f=>({...f,recliners:Number(e.target.value)}))} />
                </Field>
                <Field label="Premium Rows (after recliners)">
                  <input className={inputCls} type="number" min="0" max="10" value={form.premiumRows} onChange={e=>setForm(f=>({...f,premiumRows:Number(e.target.value)}))} />
                </Field>
              </div>

              {/* Live preview */}
              <div className="mt-2 text-xs text-gray-500 flex gap-4 flex-wrap">
                <span>Total seats: <span className="text-white font-bold">{totalSeats}</span></span>
                <span className="text-red-400">Recliner rows: {recliners}</span>
                <span className="text-amber-400">Premium rows: {premiumRows}</span>
                <span className="text-gray-300">Standard rows: {Math.max(0, standardRows)}</span>
              </div>
            </div>

            {/* Prices per category */}
            <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
              <div className="text-white font-semibold text-sm mb-3">💰 Ticket Prices (₹)</div>
              <div className="grid grid-cols-3 gap-3">
                {SEAT_TYPES.map(({ key, label, color, bg, icon }) => (
                  <div key={key} className={`rounded-xl p-3 border ${bg}`}>
                    <div className={`text-xs font-bold mb-2 ${color}`}>{icon} {label}</div>
                    <div className="relative">
                      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-semibold">₹</span>
                      <input
                        type="number" min="0" step="10"
                        className="bg-gray-900/60 border border-gray-700 text-white rounded-lg pl-6 pr-2 py-2 text-sm w-full focus:outline-none focus:border-red-500"
                        value={form.prices[key]}
                        onChange={e => setPrice(key, e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-1">
              <button type="button" onClick={closeModal} className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg py-2.5 text-sm font-semibold transition-colors">Cancel</button>
              <button type="submit" disabled={saving} className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-lg py-2.5 text-sm font-semibold transition-colors disabled:opacity-50">
                {saving ? 'Saving...' : editing ? 'Update Theater' : 'Add Theater'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default AdminTheaters;
