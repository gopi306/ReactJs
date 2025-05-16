import React, { useEffect, useState } from "react";

const CountInput = () => {
  const [count, setCount] = useState(0);
  const [username, setUsername] = useState("");

  useEffect(()=>{
    document.title=`count: ${count}`
  },[count])

  useEffect(()=>{
    console.log(username);
    
  },[username   ])

  return (
    <div className="container bg-light mt-2 p-2">
      <h1 className="bg-dark text-white p-2">UseEffect Solve the Problems</h1>
      <p className="bg-light p-4">
        Count: <span>{count}</span>
      </p>
      <button className="btn btn-success p-3 " onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <p className="m-3">
        Name: <span>{username}</span>
      </p>

      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter the name"
      />
    </div>
  );
};

export default CountInput;
