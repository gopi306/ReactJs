import React, { useEffect, useState } from "react";

const ClearInterval = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer= setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return ()=> clearInterval(timer);
  }, []);
  return (
    <div className="container bg-dark text-white mt-3 p-3">
      <div className="card-body bg-warning p-2 ">
        <h1> count :{count}</h1>
      </div>
    </div>
  );
};

export default ClearInterval;
