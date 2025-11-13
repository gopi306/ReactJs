import React, { useReducer } from 'react'

//* const [state, dispatch] = useReducer(reducer, initialState);
// reducer: A function that defines how the state should be updated based on the action. It takes two parameters: the current state and the action.
// initialState: The initial value of the state.
// State The current state returned from the useReducer hook.
// //? dispatch: A function used to send an action to the reducer to update the state.
//? counterReducer: A reducer function that handles two actions, INCREMENT and DECREMENT, updating the count value accordingly.
//? dispatch: This function triggers the reducer with the action type (INCREMENT or DECREMENT), which updates the state.

const counterReducer = (state, action)=>{
  switch (action.type){

    case 'increment':
      return {count : state.count+1};

      case 'decrement':
      return {count : state.count-1};  
      default :
      return state;
  }
}

const Reducer = () => {

  const [state, dispatch] = useReducer(counterReducer, {count: 0});


  return (
    <div>
<p>Count : {state.count}</p>

<button onClick={()=>dispatch({type: 'increment'})}>
  increment
</button>

<button onClick={()=>{
  dispatch({type: 'decrement'})
}}> 
  decrement
</button>
    </div>
  )
}

export default Reducer


