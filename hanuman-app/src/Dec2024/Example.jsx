import React, { Fragment } from "react";

let Image = () => {
  return (
  <section>
      <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPWwk9pZa77Ri5szORggYCvwWXygx1Tp8R5A&s"
      alt=""
      srcset=""
    />
    <h4>Tisinity</h4>
  </section>
  );
};

let Nested = () => {
  return <h1>Good Morning</h1>;
};
const Example = () => {
  return (
    <Fragment>
    <div>
      <h2>Using Nested Components </h2>

      <Nested />

      <Image/> <br />
      <Image/> <br />
     
    </div>
    <section>
         <Image/>
    </section>
    </Fragment>
  );
};

export default Example;
