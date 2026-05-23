import express from 'express';
import Show from '../models/Show.js';
import Booking from '../models/Booking.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/shows?movieId=&theaterId=&date=
router.get('/', async (req, res) => {
  try {
    const { movieId, theaterId, date } = req.query;
    const filter = { status: { $ne: 'cancelled' } };
    if (movieId) filter.movie = movieId;
    if (theaterId) filter.theater = theaterId;
    if (date) {
      const d = new Date(date);
      const next = new Date(d);
      next.setDate(next.getDate() + 1);
      filter.showDate = { $gte: d, $lt: next };
    } else {
      // default: only future shows (today onwards)
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      filter.showDate = { $gte: today };
    }

    const shows = await Show.find(filter)
      .populate('movie', 'title poster duration genre rating language')
      .populate('theater', 'name location latitude longitude totalRows seatsPerRow recliners premiumRows prices')
      .sort({ showDate: 1, showTime: 1 });

    res.json({ success: true, shows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/shows/:id
router.get('/:id', async (req, res) => {
  try {
    const show = await Show.findById(req.params.id)
      .populate('movie', 'title poster duration genre rating language director description')
      .populate('theater', 'name location latitude longitude totalRows seatsPerRow recliners premiumRows prices');
    if (!show) return res.status(404).json({ success: false, message: 'Show not found' });
    res.json({ success: true, show });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/shows — admin only
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const show = await Show.create(req.body);
    const populated = await Show.findById(show._id)
      .populate('movie', 'title poster')
      .populate('theater', 'name location');
    res.status(201).json({ success: true, show: populated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/shows/:id — admin only
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const show = await Show.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('movie', 'title poster')
      .populate('theater', 'name location');
    if (!show) return res.status(404).json({ success: false, message: 'Show not found' });
    res.json({ success: true, show });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/shows/:id — admin only
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Show.findByIdAndUpdate(req.params.id, { status: 'cancelled' });
    res.json({ success: true, message: 'Show cancelled' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/shows/:id/book — book seats
router.post('/:id/book', protect, async (req, res) => {
  try {
    const { seats, seatDetails, totalAmount } = req.body;
    const show = await Show.findById(req.params.id).populate('theater');
    if (!show) return res.status(404).json({ success: false, message: 'Show not found' });

    // Check if any seat is already booked
    const conflicts = seats.filter(s => show.bookedSeats.includes(s));
    if (conflicts.length > 0) {
      return res.status(409).json({ success: false, message: `Seats already booked: ${conflicts.join(', ')}` });
    }

    // Mark seats as booked in the show
    show.bookedSeats.push(...seats);
    await show.save();

    // Create booking record
    const booking = await Booking.create({
      user: req.user._id,
      show: show._id,
      seats,
      totalAmount,
      seatDetails,
      paymentStatus: 'confirmed',
    });

    // Add booking to user
    await (await import('../models/User.js')).default.findByIdAndUpdate(
      req.user._id,
      { $push: { bookings: booking._id } }
    );

    res.status(201).json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
