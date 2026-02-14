import Clock from './Clock';

export default function WorldClock({ clockData }) {
  // clockData: array of objects like
  // [{ timeZone: "Europe/London", label: "London" }, ...]

  return (
    <div className="world-clock-container">
      <h2>World Clock</h2>
      
      <div className="clock-grid">
        {clockData.map((clock, index) => (
          <div key={clock.timeZone} className="clock-item">
            <div className="city-name">{clock.label || clock.timeZone}</div>
            <Clock 
              timeZone={clock.timeZone} 
              // label={clock.label}   ← optional if you want to show label inside Clock
            />
          </div>
        ))}
      </div>
    </div>
  );
}