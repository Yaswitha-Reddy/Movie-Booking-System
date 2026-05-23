import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Public pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// User pages
import MoviesPage from './pages/MoviesPage';
import TheatreListPage from './pages/TheatreListPage';
import SeatPickerPage from './pages/SeatPickerPage';

// Admin pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminMovies from './pages/admin/AdminMovies';
import AdminTheaters from './pages/admin/AdminTheaters';
import AdminShows from './pages/admin/AdminShows';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* ── Public ── */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/movies/:movieId/theatres" element={<TheatreListPage />} />

          {/* ── Protected User ── */}
          <Route path="/shows/:showId/seats" element={<ProtectedRoute><SeatPickerPage /></ProtectedRoute>} />
          <Route path="/bookings" element={<ProtectedRoute><div className="p-20 text-center text-gray-500">My Bookings — Coming Soon</div></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><div className="p-20 text-center text-gray-500">Profile — Coming Soon</div></ProtectedRoute>} />

          {/* ── Admin (nested routes with sidebar layout) ── */}
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="movies" element={<AdminMovies />} />
            <Route path="theaters" element={<AdminTheaters />} />
            <Route path="shows" element={<AdminShows />} />
          </Route>

          {/* ── Fallback ── */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
