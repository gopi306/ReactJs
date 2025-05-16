import React, { useState } from "react";

const FormEvents = () => {

    let [state,setState]=useState({
        userName:'Lord Hanuman'
    });

    let updateInput=(event)=>{
        setState((state)=>({
             userName:event.target.value
        }))
    }
  return (
    <React.Fragment>
      <div className="container mt-3">
        <div className="row">
          <div className="col-mb-3">
            <div className="card">
              <div className="card-header">
                <p className="h4">
                    UserName
                </p>
              </div>
              <div className="card-body">
                  <form >
                    <div className="mb-3">
                    <input type="text" className="form-control" value={state.userName} onChange={updateInput}/>
                    </div>

                    <h3>{state.userName}</h3>

                  </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default FormEvents;
