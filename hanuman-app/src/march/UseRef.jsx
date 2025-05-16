import React, { useRef, useState } from "react";

// ? State (useState): When you update a state variable using setCount, it triggers a re-render of the component. 
// ! This is useful for values that need to be displayed in the UI.
//* Ref (useRef): When you update a ref using countRef.current, it does not trigger a re-render.
// * This is useful for keeping track of values that do not need to be displayed directly in the UI but may be needed for other purposes 
// *(like tracking the number of renders or previous values).

// !Additional Considerations
// ? Performance: Using useRef can help optimize performance in scenarios where frequent updates occur,
//  as it avoids unnecessary re-renders.

// ? Accessing DOM Elements:
//  useRef can also be used to directly access DOM elements,
//  which can be useful for managing focus, text selection,
//  or integrating with third-party libraries that require direct DOM manipulation.


// ?Mutable Object: 
// The object returned by useRef is mutable, 
// meaning you can change its properties without triggering a re-render, making it suitable for storing any mutable value.

// ? Initial Value: 
// The initial value of useRef is only set during the first render. 
// Subsequent renders will not reset the value, which is different from state variables that reset on re-renders.

const UseRef = () => {
  let [count, setCount] = useState(0);

  let countRef = useRef(0);

  let handleClick = () => {
    setCount(count + 1);
    countRef.current++;
    console.log(`StateUseRef :${count}`);
    console.log(`CountRef: ${countRef.current}`);
  };

  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={handleClick}>Incre</button>
    </div>
  );
};

export default UseRef;
