import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Star, Clock, Globe, SlidersHorizontal, Ticket, ChevronRight } from 'lucide-react';
import { DUMMY_MOVIES } from '../lib/dummyMovies';
import Navbar from '../components/Navbar';

const GENRES = ['All', 'Action', 'Drama', 'Comedy', 'Thriller', 'Horror', 'Sci-Fi', 'Romance', 'Adventure', 'Animation', 'Crime', 'Fantasy'];

const MoviesPage = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('now_showing');
  const [activeGenre, setActiveGenre] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    setMovies(DUMMY_MOVIES);
    setLoading(false);
  }, []);

  useEffect(() => {
    let list = movies.filter(m => m.status === activeTab);
    if (activeGenre !== 'All') list = list.filter(m => m.genre?.includes(activeGenre));
    if (search.trim()) list = list.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));
    setFiltered(list);
  }, [movies, activeTab, activeGenre, search]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-[68px]">
        {/* ── Hero Bar ── */}
        <div className="bg-gray-900 text-white py-10 px-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-extrabold mb-1">What's Showing</h1>
            <p className="text-gray-400 text-sm mb-6">Book tickets for the latest movies at theaters near you</p>
            {/* Search */}
            <div className="relative max-w-xl">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search movies..."
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/30 placeholder-gray-500"
              />
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {[['now_showing', '🎬 Now Showing'], ['coming_soon', '📅 Coming Soon']].map(([val, label]) => (
              <button key={val} onClick={() => setActiveTab(val)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-150 ${activeTab === val ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/25' : 'bg-white border-gray-200 text-gray-600 hover:border-red-300 hover:text-red-600'}`}>
                {label}
              </button>
            ))}
          </div>

          {/* Genre Pills */}
          <div className="flex gap-2 mb-8 flex-wrap">
            {GENRES.map(g => (
              <button key={g} onClick={() => setActiveGenre(g)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 ${activeGenre === g ? 'bg-gray-900 border-gray-900 text-white' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-400'}`}>
                {g}
              </button>
            ))}
          </div>

          {/* Count */}
          <div className="text-gray-500 text-sm mb-5 flex items-center gap-1">
            <SlidersHorizontal size={13} />
            {loading ? 'Loading...' : `${filtered.length} movie${filtered.length !== 1 ? 's' : ''} found`}
          </div>

          {/* Movie Grid */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
              {Array(10).fill(0).map((_, i) => (
                <div key={i} className="rounded-xl bg-gray-200 animate-pulse">
                  <div className="aspect-[2/3] rounded-t-xl bg-gray-300" />
                  <div className="p-3 space-y-2"><div className="h-3 bg-gray-300 rounded w-3/4"/><div className="h-3 bg-gray-300 rounded w-1/2"/></div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24 text-gray-400">
              <div className="text-5xl mb-4">🎬</div>
              <div className="text-lg font-semibold text-gray-500">No movies found</div>
              <p className="text-sm mt-1">Try a different genre or search term</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
              {filtered.map(movie => (
                <div key={movie._id} className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden cursor-pointer"
                  onClick={() => navigate(`/movies/${movie._id}/theatres`)}>
                  {/* Poster */}
                  <div className="relative aspect-[2/3] bg-gray-100 overflow-hidden">
                    {movie.poster
                      ? <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={e=>{ e.target.parentElement.style.background='linear-gradient(135deg,#1f2937,#111827)'; e.target.style.display='none'; }} />
                      : <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-4xl">🎬</div>
                    }
                    {/* Rating badge */}
                    {movie.rating > 0 && (
                      <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm text-yellow-400 text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                        <Star size={10} fill="currentColor" /> {movie.rating}
                      </div>
                    )}
                    {/* Coming soon overlay */}
                    {movie.status === 'coming_soon' && (
                      <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-lg">SOON</div>
                    )}
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                      <button className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors">
                        <Ticket size={12} />
                        {movie.status === 'coming_soon' ? 'More Info' : 'Select Tickets'}
                      </button>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-3">
                    <div className="font-bold text-gray-900 text-sm leading-tight truncate">{movie.title}</div>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      {movie.genre?.[0] && (
                        <span className="text-xs bg-red-50 text-red-600 border border-red-100 px-2 py-0.5 rounded-full font-semibold">{movie.genre[0]}</span>
                      )}
                      <span className="text-gray-400 text-xs flex items-center gap-1"><Clock size={10} /> {movie.duration}m</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1.5 text-xs text-gray-400">
                      <Globe size={10} /> {movie.language}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MoviesPage;
