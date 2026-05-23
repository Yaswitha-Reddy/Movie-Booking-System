import mongoose from 'mongoose';

const showSchema = new mongoose.Schema(
  {
    movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
    theater: { type: mongoose.Schema.Types.ObjectId, ref: 'Theater', required: true },
    showDate: { type: Date, required: true },
    showTime: { type: String, required: true }, // e.g. "06:30 PM"
    bookedSeats: [{ type: String }], // e.g. ["A1","B3","C7"]
    status: {
      type: String,
      enum: ['scheduled', 'ongoing', 'completed', 'cancelled'],
      default: 'scheduled',
    },
  },
  { timestamps: true }
);

const Show = mongoose.model('Show', showSchema);
export default Show;
