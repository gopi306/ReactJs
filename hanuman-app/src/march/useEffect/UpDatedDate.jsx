import React, { useEffect, useState } from "react";

export const UpDatedDate = () => {
  const [date, setDate] = useState(new Date().toLocaleTimeString()); // Initialize with current time

//   useEffect(() => {
//     const intervalId = setInterval(() => {
//       const updatedDate = new Date();
//       setDate(updatedDate.toLocaleTimeString());
//     }, 1000); // Update every second

//     // Cleanup function to clear the interval
//     return () => clearInterval(intervalId);
//   }, []); // Empty dependency array to run only on mount
useEffect(() => { 
    setInterval(() => { 
        const updatedDate = new Date(); 
        setDate(updatedDate.toLocaleTimeString());

   
    }, 1000);
    }, []);
  return (
    <div>
      <h1>Time: {date}</h1>
    </div>
  );
};



    
   