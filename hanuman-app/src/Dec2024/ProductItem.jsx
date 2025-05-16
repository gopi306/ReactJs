import React, { useState } from "react";

const ProductItem = () => {
  let [state, setState] = useState({
    product: {
      id: "01ao2",
      image:
        "https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw61458d43/images/Titan/Catalog/90188AP01_1.jpg?sw=600&sh=600",
      name: "mi Watch",
      price: 1000,
      qty: 1,
      total: "",
    },
  });

  let increment = () => {
    setState((satate) => ({
      product: {
        ...state.product,
        qty: state.product.qty + 1,
      },
    }));
  };

  let decreQty = () => {
    setState((state) => ({
        product:{
      ...state.product,
      qty: state.product.qty - 1,

        }
    }));
  };

  let { product } = state;
  return (
    <React.Fragment>
      <div className="container-fluid">
        <div className="row">
          <div className="col bg-dark text-white mt-3">
            <p className="h2">Product Item </p>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Aspernatur enim deleniti odit labore quas voluptatibus dolor
              tempora placeat veniam modi quia praesentium, impedit reiciendis
              inventore! Optio ex voluptatem iusto maiores?
            </p>
          </div>
        </div>
      </div>

      <div className="container-fluid mt-3">
        <div className="row">
          <div className="col ">
            <table className="table table-striped text-center table-hover">
              <thead className="bg-warning text-white">
                <tr>
                  <th>Id</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{product.id}</td>
                  <td>
                    <img src={product.image} width={50} alt="" />
                  </td>
                  <td>{product.name}</td>
                  <td>
                    <i
                      class="fa fa-minus-square p-1"
                      aria-hidden="true"
                      onClick={decreQty}
                    ></i>
                    {product.qty}
                    <i
                      class="fa fa-plus-square p-1"
                     
                      onClick={increment}
                    ></i>
                  </td>
                  <td>{product.price}</td>
                  <td>{product.qty * product.price}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default ProductItem;
