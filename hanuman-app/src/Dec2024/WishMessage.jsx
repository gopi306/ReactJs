import React, { useState } from "react";

const WishMessage = () => {
  let [change, setChange] = useState({
    message: "Gopi",
  });

  let sayGoodMorning = () => {
    setChange((change) => ({
      message: "Good Morning",
    }));
  };

  let sayGoodEvening=()=>{
    setChange((change)=>({
        message:"Good Evening"
    }))
  }
  return (
    <React.Fragment>
      <div className="container mt-3">
        <div className="row">
          <div className="col-md-5 ">
            <div className="card">
              <div className="card-header bg-secondary text-white text-center ">
                <p className="h4">Wish Message</p>
              </div>
              <div className="card-body ">
                <h3 style={{color:"blue"}}>{change.message}</h3>

                <button style={{color:"orange"}}
                  className="btn btn-primary btn-sm p-2 m-2 text-white"
                  onClick={sayGoodMorning}
                >
                  Good Morning
                </button>

                <button style={{color:"green"}} onClick={()=>{
                    setChange(()=>({
                        message:"Good AfterNoon"
                    }))
                }} className="btn btn-success btn-sm p-2 m-2 text-dark      ">
                  Good AfterNoon
                </button>
                <button style={{color:"lightblue"}} onClick={sayGoodEvening} className="btn btn-warning btn-sm p-2 m-2 text-dark ">
                  Good Evening
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default WishMessage;
