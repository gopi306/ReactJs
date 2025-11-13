import React, { useEffect, useState } from "react";

const UserId = ({ UserId }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(`Effect ran because count and userId can be changed`);

    console.log(` ${count} and ${UserId}`);

    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos/${UserId}/items?count=${count}"
        );
      } catch (error) {
        console.error("Error", error);
      }
    };

    fetchData();
  }, [count, UserId]);

  return (
    <div>
      <p>User ID: {UserId}</p>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>4
      {data ? (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      ) : (
        <p>Loading data …</p>
      )}
    </div>
  );
};

export default UserId;
