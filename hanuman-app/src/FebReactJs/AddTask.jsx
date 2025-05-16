import React, { useState } from "react";

//let task= 'react';

const Add_Task = () => {
  let [intialValue, setIntialValue] = useState("react");

  const handleClicked = (e) => {
    e.preventDefault();
    console.log("Buttton clicked");

    setIntialValue("node");

    //   task='node'

    //   console.log(task);
  };

  let handleInputChange = (e) => {
    console.log(e.target.value);
  };

  return (
    <div className="container mt-3 bg-dark  ">
      <div className="row">
        <div className="col-md-6">
          <form className="form-group">
            <input
              className="form-control mt-3"
              type="text"
              placeholder=" add the Task ...."
              onChange={handleInputChange}
            />

            <button
              onClick={handleClicked}
              className="btn btn-primary m-1 mb-3 "
            >
              Add Task
            </button>
          </form>

          <h1 className="text-white">{intialValue}</h1>
        </div>
      </div>
    </div>
  );
};

export default Add_Task;
