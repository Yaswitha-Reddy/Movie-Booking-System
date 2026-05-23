import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true },
    description: { type: String, required: [true, 'Description is required'] },
    duration: { type: Number, required: [true, 'Duration is required'] }, // minutes
    genre: [{ type: String }],
    language: { type: String, default: 'English' },
    rating: { type: Number, default: 0, min: 0, max: 10 },
    poster: { type: String, default: '' },
    trailer: { type: String, default: '' },
    releaseDate: { type: Date },
    director: { type: String, default: '' },
    cast: [{ name: String, role: String }],
    status: {
      type: String,
      enum: ['now_showing', 'coming_soon', 'ended'],
      default: 'now_showing',
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

movieSchema.index({ title: 'text', description: 'text' });

const Movie = mongoose.model('Movie', movieSchema);
export default Movie;
