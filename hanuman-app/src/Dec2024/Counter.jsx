import React, { useState } from "react";


const Counter = () => {
 let [count,setCount]=useState(0);
  return (
    <React.Fragment>
      <div className="container mt-3">
        <div className="row">
          <div className="col-md-3">
            <div className="card">
              <div className="card-header bg-success text-white">
                <h2>Counter</h2>
              </div>
              <div className="card-body">
                <h3>Count: {count}</h3>

               <button className="btn btn-primary btn-sm p-2 m-2" onClick={()=>{setCount(count+1)}}>Increment</button>
               <button onClick={()=>{setCount(count -1)}} className="btn btn-warning btn-sm p-2 m-4 text-dark">Decrement</button>
               <button onClick={()=>{setCount(0)}} className="btn btn-warning btn-sm p-2 text-dark">Reset</button>
            
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Counter;
