import React from 'react'

const EventHandler = () => {
    
    let ClickMe=(e,firstName)=>{
        console.log("click the button", e , firstName);
        
    }

  return (


    <div>
      <h2>Hai I Learn Event Handler</h2>

      <button onClick={(e)=>ClickMe(e,'gopinath')}>ClockMe</button>
    </div>
  )
}

export default EventHandler
