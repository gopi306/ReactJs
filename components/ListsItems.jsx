import React from 'react'

const ListsItems = () => {
    
  let fruits = ['mango', 'orange','sapota', 'nestedApple'];

  return (
    <div>
   
           
        {fruits.map((item, index)=>(
          <li key={index}>
          {item}
        </li>))
}
  
     
    </div>
  )
}

export default ListsItems