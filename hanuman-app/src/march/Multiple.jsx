import React from 'react'
import { useState } from 'react'

const Multiple = () => {
let [name,setName]=useState('');
let [age,setAge]=useState(0); 
  return (
    <div className='mt-2 p-3 bg-success'>
      <label htmlFor="" className='text-white'>Name:</label>
       <input type="text" placeholder='Enter the name' onChange={(e)=>setName(e.target.value)} className='m-2'/><br></br>
      <label htmlFor="" className='text-white'>Age:</label>
       <input type="number" placeholder=' Enter the age' onChange={(e)=>setAge(e.target.value)} />
     <h2 className='text-white bg-dark mt-3 p-4'>Hai,i am {name}. i am {age} Old </h2>
    </div>
  )
}

export default Multiple
