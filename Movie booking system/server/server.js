import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import movieRoutes from './routes/movies.js';
import theaterRoutes from './routes/theaters.js';
import showRoutes from './routes/shows.js';
import User from './models/User.js';

dotenv.config();
connectDB();

// ── Seed default admin on startup ──────────────────────────
const seedAdmin = async () => {
  try {
    const exists = await User.findOne({ role: 'admin' });
    if (!exists) {
      await User.create({ name: 'Admin', email: 'admin@cinebook.com', password: 'Admin@123', role: 'admin' });
      console.log('✅ Admin seeded → admin@cinebook.com  |  Admin@123');
    }
  } catch (e) {
    console.error('Seed error:', e.message);
  }
};
seedAdmin();

const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ─────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/theaters', theaterRoutes);
app.use('/api/shows', showRoutes);

// Admin stats endpoint
app.get('/api/admin/stats', async (req, res) => {
  try {
    const [movies, theaters, shows, users, bookings] = await Promise.all([
      (await import('./models/Movie.js')).default.countDocuments({ isActive: true }),
      (await import('./models/Theater.js')).default.countDocuments({ isActive: true }),
      (await import('./models/Show.js')).default.countDocuments({ status: 'scheduled' }),
      User.countDocuments({ role: 'user' }),
      (await import('./models/Booking.js')).default.countDocuments({ paymentStatus: 'confirmed' }),
    ]);
    res.json({ success: true, stats: { movies, theaters, shows, users, bookings } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Health check
app.get('/api/health', (req, res) => res.json({ success: true, message: '🎬 CineBook API is running!' }));

// 404
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
