import React, { useState } from 'react'

const CountrUseEffect = () => {

    let [count,setCount]=useState(0);

    let Increment=()=>{
        setCount(count+1);
    }
  return (
    <div>
      <h1>You have Clicked Button :{count}</h1>

      <button onClick={Increment} className='btn btn-primary m-1'>Increment</button>
    </div>
  )
}

export default CountrUseEffect
