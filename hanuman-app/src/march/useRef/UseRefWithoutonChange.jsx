import React, { useRef } from 'react'

//! Key Features
// ?Using useRef:
//  *The component demonstrates how to use the useRef hook to directly access the value of an input field without needing to manage its state with useState or handle onChange events.
// Form Submission:
//  The value of the input field is retrieved and logged to the console when the form is submitted, showcasing a simple way to handle form data.


const UseRefWithoutonChange = () => {

let data =useRef(null);

let submitHandler=(event)=>{
    event.preventDefault();
    console.log(data.current.value);
    
}

  return (
    <div className='container mt-4 bg-light '>
      <center>
        <form  onSubmit={submitHandler}>
            <input ref={data} type="text" placeholder='Enter the Name' />
            <input type="submit"  />
        </form>
      </center>
    </div>
  )
}

export default UseRefWithoutonChange
