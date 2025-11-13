import React, { Fragment, useReducer } from "react";

const reducer = (state, action) => {
  if(action.type === "Delete_Person"){
    const newPerson = state.data.filter((eachPerson)=>{
      return eachPerson.id !== action.payload
    })
    return {
      ...state, 
      data: newPerson, 

    }
  }
};
const DataFetch = () => {
  const intialState = {
    data: [
      { id: "12345", firstName: "GOPI Nath", email: "gopi@email.com" },
      {
        id: "Chaarvi1233",
        firstName: "Chaarvi Sree",
        email: "ChaarviReddy@email.com",
      },
    ],
  };

  const [state, dispatch] = useReducer(reducer, intialState);

  const handleDelete =(id)=>{
    dispatch({
      type: "Delete_Person",
      payload: id
    })
  } 
  return (
    <Fragment>
      {state.data.map((eachItem) => {
        const { id, firstName, email } = eachItem;
        return (
          <div key={id}>
            <h1>{firstName} </h1>
            <h2>{email} </h2>
            <button onClick={()=>handleDelete(id)}>Delete</button>
          </div>
        );
      })}

      
    </Fragment>
  );
};
export default DataFetch;
