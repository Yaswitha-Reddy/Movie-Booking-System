import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Armchair, BadgeIndianRupee, Film, MonitorPlay, Ticket } from 'lucide-react';
import Navbar from '../components/Navbar';
import api from '../lib/api';

const MOVIES = {
  1: { title: 'Dune: Part Two', genre: 'Sci-Fi', duration: '166 min', rating: '8.5', format: 'IMAX', language: 'English' },
  2: { title: 'Oppenheimer', genre: 'Drama', duration: '180 min', rating: '8.9', format: 'Dolby Atmos', language: 'English' },
  3: { title: 'Deadpool & Wolverine', genre: 'Action', duration: '128 min', rating: '7.8', format: '3D', language: 'English' },
  4: { title: 'Interstellar', genre: 'Sci-Fi', duration: '169 min', rating: '8.7', format: '4DX', language: 'English' },
};

const BOOKED = new Set(['A2', 'A3', 'B7', 'C5', 'D1', 'D2', 'E9', 'F4', 'G8', 'H10']);

const getSeatTone = (seatId, selected) => {
  if (BOOKED.has(seatId)) return 'booked';
  if (selected) return 'selected';
  return 'available';
};

const SeatSelectionPage = () => {
  const { id } = useParams();
  const movie = MOVIES[id] || MOVIES[1];
  const [selectedSeats, setSelectedSeats] = useState(['C3', 'C4']);
  const [layout, setLayout] = useState({
    totalRows: 8,
    leftSeats: 5,
    rightSeats: 5,
    aisleGap: 2,
    recliners: 2,
    premiumRows: 3,
  });

  const allRows = useMemo(
    () => Array.from({ length: Math.min(layout.totalRows, 26) }, (_, i) => String.fromCharCode(65 + i)),
    [layout.totalRows]
  );

  useEffect(() => {
    const loadLayout = async () => {
      try {
        const { data } = await api.get('/theaters/active');
        if (data?.theater) {
          setLayout({
            totalRows: data.theater.totalRows ?? 8,
            leftSeats: data.theater.leftSeats ?? 5,
            rightSeats: data.theater.rightSeats ?? 5,
            aisleGap: data.theater.aisleGap ?? 2,
            recliners: data.theater.recliners ?? 2,
            premiumRows: data.theater.premiumRows ?? 3,
          });
        }
      } catch {
        // Keep defaults if layout endpoint is unavailable.
      }
    };

    loadLayout();
  }, []);

  const seatGroups = useMemo(() => {
    return allRows.map((row) => {
      const seats = Array.from(
        { length: layout.leftSeats + layout.rightSeats },
        (_, index) => `${row}${index + 1}`
      );
      return { row, seats };
    });
  }, [allRows, layout.leftSeats, layout.rightSeats]);

  const toggleSeat = (seatId) => {
    if (BOOKED.has(seatId)) return;
    setSelectedSeats((current) =>
      current.includes(seatId)
        ? current.filter((seat) => seat !== seatId)
        : [...current, seatId]
    );
  };

  const seatPrice = selectedSeats.reduce((total, seatId) => {
    if (['A', 'B'].includes(seatId[0])) return total + 250;
    if (['C', 'D', 'E'].includes(seatId[0])) return total + 180;
    return total + 120;
  }, 0);

  const sectionRows = allRows;
  const reclinerRows = sectionRows.slice(0, layout.recliners);
  const premiumRows = sectionRows.slice(layout.recliners, layout.recliners + layout.premiumRows);
  const classicRows = sectionRows.slice(layout.recliners + layout.premiumRows);

  const sections = [
    { title: 'Recliner', subtitle: 'Top comfort', rows: reclinerRows },
    { title: 'Premium', subtitle: 'Best view', rows: premiumRows },
    { title: 'Classic', subtitle: 'Value seats', rows: classicRows },
  ].filter((section) => section.rows.length > 0);

  return (
    <div>
      <Navbar fixed={false} />
      <main className="seat-page">
        <div className="container-max seat-page-container">
          <div className="seat-main">
            <div className="seat-header">
              <Link to="/movies" className="seat-back-link">
                <ArrowLeft size={16} /> Back
              </Link>
              <span className="badge badge-red">{movie.format}</span>
            </div>

            <div className="movie-strip">
              <div className="movie-poster-fallback">
                <Film size={26} />
              </div>
              <div>
                <h1>{movie.title}</h1>
                <p>{movie.genre} · {movie.duration} · {movie.language}</p>
              </div>
              <div className="movie-score">
                <span>Rating</span>
                <strong>{movie.rating}</strong>
              </div>
            </div>

            <div className="seat-legend">
              <div><span className="legend-box available" />Available</div>
              <div><span className="legend-box selected" />Selected</div>
              <div><span className="legend-box booked" />Sold</div>
            </div>

            {sections.map((section) => (
              <section className="seat-section" key={section.title}>
                <div className="seat-section-title">{section.title}</div>
                <div className="seat-section-subtitle">{section.subtitle}</div>
                <div className="seat-grid">
                  {seatGroups
                    .filter(({ row }) => section.rows.includes(row))
                    .map(({ row, seats }) => (
                      <div key={row} className="seat-row">
                        <div className="seat-row-label">{row}</div>
                        <div className="seat-row-seats">
                          {seats.map((seatId, index) => {
                            const selected = selectedSeats.includes(seatId);
                            const state = getSeatTone(seatId, selected);
                            const isAfterLeft = index === layout.leftSeats - 1;
                            return [
                              <div key={`${seatId}-seat`} className="seat-cell-wrap">
                                <button
                                  type="button"
                                  className={`seat-cell ${state}`}
                                  onClick={() => toggleSeat(seatId)}
                                  disabled={BOOKED.has(seatId)}
                                  aria-label={`Seat ${seatId}`}
                                >
                                  <Armchair size={10} />
                                  <span>{seatId.slice(1)}</span>
                                </button>
                              </div>,
                              isAfterLeft ? <div key={`${seatId}-gap`} className="seat-middle-gap" style={{ width: `${layout.aisleGap * 8}px` }} /> : null,
                            ];
                          })}
                        </div>
                      </div>
                    ))}
                </div>
              </section>
            ))}

            <div className="screen-wrap bottom-screen">
              <div className="screen-label">
                <MonitorPlay size={16} /> SCREEN THIS SIDE
              </div>
              <div className="screen-bar" />
            </div>
          </div>

          <div className="seat-minibar card">
            <div className="seat-minibar-info">
              <span>{selectedSeats.length} seat(s)</span>
              <strong><BadgeIndianRupee size={14} /> {seatPrice}</strong>
            </div>
            <button className="btn btn-primary" type="button" disabled={!selectedSeats.length}>
              <Ticket size={16} /> Continue
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SeatSelectionPage;
