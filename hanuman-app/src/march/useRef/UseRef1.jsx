import React, { useRef, useState } from "react";

const UseRef1 = () => {
  let [count, setCount] = useState(0);

  let [totalClicks, setTotalClicks] = useState(0);

  let countRef = useRef(0);

  //!  Call The 2 Button
//   ?? 1 is count Button
  let handleCick = () => {
    setCount(count + 1);
    countRef.current++;
    setTotalClicks(totalClicks + 1);

    console.log(`StateUseRef1 : ${count}`);
    console.log(`TotalClicks: ${countRef.current}`);
  };
//   ? 2 is reset button
  let resetHandle = () => {
    setCount(0);
    countRef.current = 0;
    setTotalClicks(0);
  };
  return (
    <div>
      <h1>Count:{count}</h1>
      <h1>TotalClicke:{totalClicks}</h1>

      <button onClick={handleCick}>Incre</button>
      <button onClick={resetHandle}>Reset</button>
    </div>
  );
};

export default UseRef1;
