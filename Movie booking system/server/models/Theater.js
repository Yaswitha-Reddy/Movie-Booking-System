import mongoose from 'mongoose';

const theaterSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Theater name is required'], trim: true },
    location: { type: String, required: [true, 'Location is required'], trim: true },
    latitude: { type: Number, default: null },
    longitude: { type: Number, default: null },
    totalRows: { type: Number, required: true, default: 10, min: 1, max: 26 },
    seatsPerRow: { type: Number, required: true, default: 14, min: 5, max: 30 },
    recliners: { type: Number, default: 1, min: 0 },
    premiumRows: { type: Number, default: 2, min: 0 },
    prices: {
      standard: { type: Number, default: 150 },
      premium: { type: Number, default: 250 },
      recliner: { type: Number, default: 400 },
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

theaterSchema.virtual('totalSeats').get(function () {
  return this.totalRows * this.seatsPerRow;
});

const Theater = mongoose.model('Theater', theaterSchema);
export default Theater;
