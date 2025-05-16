import React, { useState,useEffect } from 'react'

const Time = () => {

    let [seconds,setSeconds]=useState(0);
    let [isActive,setIsActive]=useState(false)  //* State to track if the timer is active
    
     useEffect(() => {
      let interval =null;
      if(isActive){
        interval=setInterval(()=>{
            setSeconds(prevSeconds=>prevSeconds+1);       
        },1000);
      }
      else if  (!isActive && seconds !== 0){
           clearInterval(interval);  
      }
      return ()=>clearInterval(interval);

    }, [isActive,seconds])
     let Timer=()=>{
         setIsActive(!isActive);
     }
   

     let ResetTimer =()=>{
        setIsActive(false);
        setSeconds(0);
     }

     let minutes=Math.floor(seconds/60);

     let displaySeconds= seconds%60;
    return (
  <React.Fragment>
    <div className=' container m-2 bg-dark'>
        <h1 className='text-white m-2 p-3'> Time: {minutes}:{displaySeconds}</h1>

        <button className='btn btn-success m-1 mb-3' onClick={Timer}>{isActive ?'stop':'start'}</button>
        <button className='btn btn-warning m-1 mb-3 ' onClick={ResetTimer}>Reset</button>
    </div>
  </React.Fragment>
  )
}

export default Time
