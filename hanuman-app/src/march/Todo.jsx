import React, { useState } from "react";

export const Todo = () => {
  let [inputValue, setInputValue] = useState('');
  let [todos, setTodos] = useState([]);

  let Addtodo = () => {
    if (inputValue) {
      setTodos([...todos, inputValue]);
      setInputValue("");
    }
  };
  return (
    <React.Fragment>
      <div className="container mt-3 p-2">
        <div className="card p-4">
          <div className="card-header bg-warning  p-2 m-2 ">
            <h2>Todo List</h2>
          </div>
          <div className="card-body bg-dark text-white mt- p-2">
            <input
              type="text"
              className="mt-2"
              placeholder="Add a New Name"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            /> <br />
            <button onClick={Addtodo}>Add ToDo</button>
           
           <div>
           <ol>
              {todos.map((todo, index) => (
                <li key={index}>{todo}</li>
              ))}
            </ol>
           </div>
          </div>


        </div>
      </div>
    </React.Fragment>
  );
};

export default Todo;
