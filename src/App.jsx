// src/App.jsx
import Clock from './Clock';
import './App.css'; // optional global styles

function App() {
  return (
    <div className="app">
      <h1>World Clock</h1>
      <div className="clocks-row">
        <Clock 
          timeZone="Asia/Bahrain" 
          label="Manama" 
          flag="🇧🇭" 
        />
        <Clock 
          timeZone="America/New_York" 
          label="New York" 
          flag="🇺🇸" 
        />
        <Clock 
          timeZone="Europe/London" 
          label="London" 
          flag="🇬🇧" 
        />
        <Clock 
          timeZone="Asia/Tokyo" 
          label="Tokyo" 
          flag="🇯🇵" 
        />
      </div>
    </div>
  );
}

export default App;
