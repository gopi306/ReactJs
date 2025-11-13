import React, { useEffect, useState }  from "react";

const UpdatingTime = ()=>{
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(()=>{
   const interval =  setInterval(()=>{
      setCurrentTime(new Date().toLocaleTimeString());
    },1000)
    return ()=> clearInterval(interval); // Cleanup interval
  },)
  return(

    <h1>{currentTime} </h1>

  )
}
export default UpdatingTime;