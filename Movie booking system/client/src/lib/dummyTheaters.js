import { DUMMY_MOVIES } from './dummyMovies';

const DUMMY_THEATERS = [
  {
    _id: 'dth-1',
    name: 'PVR Nexus Mall',
    location: 'Koramangala, Bengaluru',
    latitude: 12.9352,
    longitude: 77.6245,
    totalRows: 10,
    seatsPerRow: 14,
    recliners: 2,
    premiumRows: 3,
    prices: { recliner: 420, premium: 280, standard: 180 },
  },
  {
    _id: 'dth-2',
    name: 'INOX City Center',
    location: 'Rajajinagar, Bengaluru',
    latitude: 12.9916,
    longitude: 77.5547,
    totalRows: 9,
    seatsPerRow: 12,
    recliners: 1,
    premiumRows: 3,
    prices: { recliner: 390, premium: 260, standard: 170 },
  },
  {
    _id: 'dth-3',
    name: 'Cinepolis Orion East',
    location: 'Marathahalli, Bengaluru',
    latitude: 12.9591,
    longitude: 77.6974,
    totalRows: 11,
    seatsPerRow: 13,
    recliners: 2,
    premiumRows: 4,
    prices: { recliner: 440, premium: 300, standard: 190 },
  },
  {
    _id: 'dth-4',
    name: 'Miraj Cinemas Riverside',
    location: 'HSR Layout, Bengaluru',
    latitude: 12.9116,
    longitude: 77.6474,
    totalRows: 8,
    seatsPerRow: 12,
    recliners: 1,
    premiumRows: 2,
    prices: { recliner: 360, premium: 240, standard: 160 },
  },
];

const DUMMY_SHOWS = [
  { _id: 'dshow-101', movieId: 'dum-1', theaterId: 'dth-1', showTime: '10:30 AM', showDate: '2026-04-05T10:30:00.000Z', bookedSeats: ['A1', 'A2', 'C5', 'D8'] },
  { _id: 'dshow-102', movieId: 'dum-1', theaterId: 'dth-2', showTime: '01:45 PM', showDate: '2026-04-05T13:45:00.000Z', bookedSeats: ['B4', 'C2', 'F6'] },
  { _id: 'dshow-103', movieId: 'dum-1', theaterId: 'dth-3', showTime: '07:15 PM', showDate: '2026-04-05T19:15:00.000Z', bookedSeats: ['A3', 'A4', 'A5', 'E9', 'F1'] },
  { _id: 'dshow-201', movieId: 'dum-2', theaterId: 'dth-1', showTime: '11:20 AM', showDate: '2026-04-05T11:20:00.000Z', bookedSeats: ['B1', 'B2', 'B3'] },
  { _id: 'dshow-202', movieId: 'dum-2', theaterId: 'dth-4', showTime: '04:20 PM', showDate: '2026-04-05T16:20:00.000Z', bookedSeats: ['D1', 'D2', 'E3'] },
  { _id: 'dshow-301', movieId: 'dum-3', theaterId: 'dth-2', showTime: '09:40 AM', showDate: '2026-04-05T09:40:00.000Z', bookedSeats: ['A8', 'A9'] },
  { _id: 'dshow-302', movieId: 'dum-3', theaterId: 'dth-3', showTime: '06:00 PM', showDate: '2026-04-05T18:00:00.000Z', bookedSeats: ['C7', 'C8', 'C9'] },
  { _id: 'dshow-401', movieId: 'dum-4', theaterId: 'dth-1', showTime: '03:10 PM', showDate: '2026-04-06T15:10:00.000Z', bookedSeats: [] },
  { _id: 'dshow-501', movieId: 'dum-5', theaterId: 'dth-4', showTime: '08:40 PM', showDate: '2026-04-06T20:40:00.000Z', bookedSeats: [] },
  { _id: 'dshow-601', movieId: 'dum-6', theaterId: 'dth-2', showTime: '05:25 PM', showDate: '2026-04-05T17:25:00.000Z', bookedSeats: ['A1', 'H4'] },
  { _id: 'dshow-701', movieId: 'dum-7', theaterId: 'dth-3', showTime: '02:00 PM', showDate: '2026-04-06T14:00:00.000Z', bookedSeats: [] },
  { _id: 'dshow-801', movieId: 'dum-8', theaterId: 'dth-1', showTime: '09:55 PM', showDate: '2026-04-05T21:55:00.000Z', bookedSeats: ['A10', 'B10', 'C10', 'D10'] },
];

export const getDummyMovieAndShows = (movieId) => {
  const movie = DUMMY_MOVIES.find((m) => m._id === movieId) || null;

  const shows = DUMMY_SHOWS
    .filter((show) => show.movieId === movieId)
    .map((show) => {
      const theater = DUMMY_THEATERS.find((t) => t._id === show.theaterId);
      return theater ? { ...show, theater } : null;
    })
    .filter(Boolean);

  return { movie, shows };
};

export { DUMMY_THEATERS, DUMMY_SHOWS };