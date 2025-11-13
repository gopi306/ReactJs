import React, { useEffect, useState } from "react";

const Counter = () => {

  const  [count , setCount] =useState(0);

  useEffect(()=>{
    document.title = `your clicked ${count } times`
    console.log(count);
    
  },[])

//   !!useEffect with Empty Dependency Array

//! // !Open the console to see the effect log.
  return (
    <div>
      <button onClick={() => setCount(count+ 1)}>
        Count: {count} times
      </button>
    </div>
  );
};

export default Counter;


// 