import React, { useEffect } from 'react'

export const Index = () => {

    useEffect(()=>{
        console.log("Hello,UseEffect");
        
    },[])
  return (
    <div>
      <h1>Hello,UseEffect</h1>
    </div>
  )
}


