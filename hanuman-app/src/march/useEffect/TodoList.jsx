import React from 'react'

const TodoList = () => {

    // Define the intial state
   const intialState= {todos: []};

function reducer(state,action){
   switch (action.type){
    case 'add':
        return {todos :[...state.todos,action.payload]};
    case 'remove' :
        return {todos:state.todos.filter((_,index)=>index!==  action.payload)};   
    default : 
     throw new Error();
      
  
    }
}

  return (
    <div>
      
    </div>
  )
}

export default TodoList
