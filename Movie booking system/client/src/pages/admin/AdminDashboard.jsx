import { useEffect, useState } from 'react';
import { Film, Building2, Calendar, Users, Ticket, TrendingUp } from 'lucide-react';
import api from '../../lib/api';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
      <Icon size={22} className="text-white" />
    </div>
    <div>
      <div className="text-2xl font-extrabold text-white">{value ?? '—'}</div>
      <div className="text-gray-400 text-sm">{label}</div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats').then(r => { setStats(r.data.stats); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const cards = [
    { icon: Film, label: 'Active Movies', value: stats?.movies, color: 'bg-red-600' },
    { icon: Building2, label: 'Theaters', value: stats?.theaters, color: 'bg-amber-600' },
    { icon: Calendar, label: 'Upcoming Shows', value: stats?.shows, color: 'bg-blue-600' },
    { icon: Users, label: 'Registered Users', value: stats?.users, color: 'bg-green-600' },
    { icon: Ticket, label: 'Confirmed Bookings', value: stats?.bookings, color: 'bg-purple-600' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Overview of CineBook platform</p>
      </div>

      {loading ? (
        <div className="text-gray-500 text-sm">Loading stats...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map(c => <StatCard key={c.label} {...c} />)}
        </div>
      )}

      <div className="mt-10 bg-gray-900 border border-gray-800 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={18} className="text-red-500" />
          <h2 className="text-white font-bold">Quick Guide</h2>
        </div>
        <ol className="space-y-2 text-gray-400 text-sm list-decimal list-inside">
          <li>Go to <span className="text-red-400 font-semibold">Movies</span> → Add movies with poster URL, genre, and details</li>
          <li>Go to <span className="text-red-400 font-semibold">Theaters</span> → Add theaters with seat layout and set prices per category</li>
          <li>Go to <span className="text-red-400 font-semibold">Shows</span> → Schedule shows linking a movie + theater + date/time</li>
          <li>Users can then browse movies, select shows, pick seats, and book!</li>
        </ol>
      </div>
    </div>
  );
};

export default AdminDashboard;
