import React, { useEffect, useState } from 'react'

const WindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(()=>{
   const handleResize =()=> setWidth(window.innerWidth);

window.addEventListener('resize', handleResize);

return ()=> window.removeEventListener('resize', handleResize);
  },[])
  return (
    <div>WindowWidth : {width}</div>
  )
}

export default WindowWidth



//! What’s happening:

// On mount, an event listener is added for window resize.

// Whenever the window resizes, we update width state.

// When the component unmounts, the cleanup function removes the event listener.

// Because dependency array is empty [], the effect only runs once on mount (and the cleanup runs on unmount).
// Reference: cleaned up listener pattern. 


// Use case: Good for syncing UI with external event systems or window/device properties.