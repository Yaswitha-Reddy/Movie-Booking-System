import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    show: { type: mongoose.Schema.Types.ObjectId, ref: 'Show', required: true },
    seats: [{ type: String }],
    totalAmount: { type: Number, required: true },
    bookingCode: { type: String, unique: true },
    paymentStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'failed', 'refunded'],
      default: 'pending',
    },
    seatDetails: [
      {
        seatId: String,
        type: { type: String, enum: ['standard', 'premium', 'recliner'] },
        price: Number,
      },
    ],
  },
  { timestamps: true }
);

bookingSchema.pre('save', function (next) {
  if (!this.bookingCode) {
    this.bookingCode = 'CB' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase();
  }
  next();
});

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
