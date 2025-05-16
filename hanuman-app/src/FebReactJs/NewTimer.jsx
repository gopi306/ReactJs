import React, { useState, useEffect } from 'react';
// import './Timer.css'; // Import your CSS file

export const NewTimer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [inputTime, setInputTime] = useState(''); // State for user input
  const [laps, setLaps] = useState(() => {
    // Retrieve laps from local storage on initial render
    const savedLaps = localStorage.getItem('laps');
    return savedLaps ? JSON.parse(savedLaps) : [];
  });

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, seconds]);

  useEffect(() => {
    // Save laps to local storage whenever they change
    localStorage.setItem('laps', JSON.stringify(laps));
  }, [laps]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setSeconds(0);
    setLaps([]); // Reset laps when timer is reset
    localStorage.removeItem('laps'); // Clear laps from local storage
  };

  const handleInputChange = (e) => {
    setInputTime(e.target.value);
  };

  const setCustomTime = () => {
    const timeInSeconds = parseInt(inputTime, 10);
    if (!isNaN(timeInSeconds) && timeInSeconds >= 0) {
      setSeconds(timeInSeconds);
      setInputTime(''); // Clear input field
    }
  };

  const recordLap = () => {
    setLaps([...laps, seconds]); // Record the current seconds as a lap
  };

  const minutes = Math.floor(seconds / 60);
  const displaySeconds = seconds % 60;

  return (
    <div className="timer-container">
      <h1>
        Timer: {minutes}m {displaySeconds}s
      </h1>
      <input
        type="number"
        value={inputTime}
        onChange={handleInputChange}
        placeholder="Set time in seconds"
      />
      <button onClick={setCustomTime}>Set Time</button>
      <button onClick={toggleTimer}>
        {isActive ? 'Stop' : 'Start'}
      </button>
      <button onClick={resetTimer}>Reset</button>
      <button onClick={recordLap} disabled={!isActive}>Lap</button>

      <h2>Laps:</h2>
      <ul>
        {laps.map((lap, index) => {
          const lapMinutes = Math.floor(lap / 60);
          const lapSeconds = lap % 60;
          return (
            <li key={index}>
              Lap {index + 1}: {lapMinutes}m {lapSeconds}s
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default NewTimer;