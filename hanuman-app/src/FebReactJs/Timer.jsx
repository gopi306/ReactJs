import React, { useState, useEffect } from 'react';

const Timer = () => {

    let gopi = new Audio()
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prevSeconds => prevSeconds + 1);
    }, 1000);

    // Cleanup function to clear the interval
    return () => clearInterval(interval);
  }, []); // Empty array means this runs once on mount

  return <div>Seconds: {seconds}</div>;
};

export default Timer;