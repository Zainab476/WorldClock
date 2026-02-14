// src/Clock.jsx
import { useState, useEffect } from 'react';
import './Clock.css'; // we'll add this next

export default function Clock({ timeZone, label, flag }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Get hour (0-11 for rotation), minute, second
  const options = { timeZone, hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false };
  const formatter = new Intl.DateTimeFormat('en-US', options);
  const parts = formatter.formatToParts(time);

  const hour12 = parseInt(parts.find(p => p.type === 'hour').value);
  const minute = parseInt(parts.find(p => p.type === 'minute').value);
  const second = parseInt(parts.find(p => p.type === 'second').value);

  // For 12-hour clock rotation (0-11)
  const hour = hour12 % 12;

  // Rotations (degrees)
  const secondDeg = second * 6;               // 360/60 = 6
  const minuteDeg = minute * 6 + second * 0.1; // + small movement from seconds
  const hourDeg   = hour * 30 + minute * 0.5;  // 360/12 = 30, +0.5 per minute

  // Digital time below (with day abbreviation)
  const digital = time.toLocaleString('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return (
    <div className="clock-container">
      <div className="analog-clock">
        <div className="clock-face">
          <div className="number number-1">1</div>
          <div className="number number-2">2</div>
          <div className="number number-3">3</div>
          <div className="number number-4">4</div>
          <div className="number number-5">5</div>
          <div className="number number-6">6</div>
          <div className="number number-7">7</div>
          <div className="number number-8">8</div>
          <div className="number number-9">9</div>
          <div className="number number-10">10</div>
          <div className="number number-11">11</div>
          <div className="number number-12">12</div>

          <div className="hand hour"   style={{ transform: `rotate(${hourDeg}deg)`   }} />
          <div className="hand minute" style={{ transform: `rotate(${minuteDeg}deg)` }} />
          {/* <div className="hand second" style={{ transform: `rotate(${secondDeg}deg)` }} /> */} {/* uncomment if you want second hand */}
          <div className="center-dot" />
        </div>
      </div>

      <div className="info">
        {flag && <span className="flag">{flag}</span>}
        <span className="city">{label}</span>
      </div>

      <div className="digital">{digital}</div>
    </div>
  );
}