import React, { useState } from "react";
// !Key Points
// *Preventing Default Behavior:
// ? The line event.preventDefault(); is crucial as it prevents the form from submitting in the traditional way, which would cause a page refresh.

//* Input Validation:
// ? The check if (input.trim() === "") return; ensures that you do not add empty todos to the list. If the input is empty or consists only of whitespace, the function exits early.
 
//*Updating State:
// ? The setTodos function updates the todos state by creating a new array that includes the previous todos and the new todo object.

//* Clearing Input:
// ? After adding a todo, the input field is cleared by setting setInput("").

const Todos = () => {
  const [input, setInput] = useState(""); // Initialize input as an empty string
  const [todos, setTodos] = useState([]); // Initialize todos as an empty array

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent the default form submission behavior
    if (input.trim() === "") return; // Prevent adding empty todos

    // Update the todos state
    setTodos((prevTodos) => [
      ...prevTodos,
      {
        text: input,
        id: Math.floor(Math.random() * 1000), // Use a larger range for IDs
      },
    ]);
    setInput(""); // Clear the input field
  };

  return (
    <div className="container mt-4 p-3 text-white bg-dark">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Write the input"
          value={input}
          onChange={(e) => setInput(e.target.value)} // Update input state correctly
        />
        <button type="submit">Add Todo</button> {/* Add button text */}
      </form>

      <ul>
        {todos.map(({ text, id }) => (
          <li key={id}>
            <h2 className="bg-secondary text-white p-1 mt-2 text-center">{text}</h2>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todos;