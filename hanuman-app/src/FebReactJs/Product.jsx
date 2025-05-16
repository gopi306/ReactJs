import React from "react";

const Product_Item = () => {
  return (
    <React.Fragment>
      <div className="container mt-3">
        <div className="row">
          <div className="col">
            <div className="card-header bg-dark text-white">
              <p className="display-4 p-2"> Product Item</p>
            </div>
            <div className="card-body bg-light">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
                nam cumque quaerat tenetur! Doloremque dignissimos eaque minus
                veritatis nemo cupiditate harum commodi error autem facilis
                doloribus quo consequatur, consequuntur iusto?
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col">
            <table className="table table-stripped table-center table-hover">
              <thead className="bg-dark text-white">
                <tr >
                  <th >S.No</th>
                  <th >Name</th>
                  <th >Image</th>
                  <th>Price</th>
                  <th >Qty</th>
                  <th >Total</th>
                </tr>
              </thead>
            </table>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Product_Item;
