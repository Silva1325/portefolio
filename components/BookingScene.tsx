const hours = ["09", "10", "11", "12", "13"];

// Column (chair), start and length in half-hour rows, in the order they get booked.
const bookings = [
  { chair: 1, start: 1, rows: 2, label: "Haircut", tone: "red" },
  { chair: 3, start: 2, rows: 3, label: "Cut and beard", tone: "blue" },
  { chair: 2, start: 3, rows: 2, label: "Beard trim", tone: "cream" },
  { chair: 1, start: 5, rows: 3, label: "Cut and beard", tone: "blue" },
  { chair: 3, start: 7, rows: 2, label: "Haircut", tone: "red" },
  { chair: 2, start: 6, rows: 2, label: "Haircut", tone: "red" },
  { chair: 1, start: 9, rows: 1, label: "Shave", tone: "cream" },
  { chair: 2, start: 9, rows: 2, label: "Beard trim", tone: "blue" },
];

/** A barber pole behind a shop's day, which fills up with bookings on load. */
export function BookingScene() {
  return (
    <div
      className="scene"
      role="img"
      aria-label="Illustration of a barbershop's daily schedule filling with bookings"
    >
      <div className="scene-pole" />
      <div className="scene-window">
        <div className="scene-hours">
          {hours.map((hour) => (
            <span key={hour}>{hour}</span>
          ))}
        </div>
        <div className="scene-day">
          {bookings.map(({ chair, start, rows, label, tone }, i) => (
            <span
              key={`${chair}-${start}`}
              className="scene-booking"
              data-tone={tone}
              style={{
                gridColumn: chair,
                gridRow: `${start} / span ${rows}`,
                animationDelay: `${900 + i * 380}ms`,
              }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
