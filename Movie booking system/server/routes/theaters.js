import express from 'express';
import Theater from '../models/Theater.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/theaters
router.get('/', async (req, res) => {
  try {
    const theaters = await Theater.find({ isActive: true }).sort({ name: 1 });
    res.json({ success: true, theaters });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/theaters/:id
router.get('/:id', async (req, res) => {
  try {
    const theater = await Theater.findById(req.params.id);
    if (!theater) return res.status(404).json({ success: false, message: 'Theater not found' });
    res.json({ success: true, theater });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/theaters — admin only
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const theater = await Theater.create(req.body);
    res.status(201).json({ success: true, theater });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/theaters/:id — admin only
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const theater = await Theater.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!theater) return res.status(404).json({ success: false, message: 'Theater not found' });
    res.json({ success: true, theater });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/theaters/:id — admin only
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const theater = await Theater.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!theater) return res.status(404).json({ success: false, message: 'Theater not found' });
    res.json({ success: true, message: 'Theater removed' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
