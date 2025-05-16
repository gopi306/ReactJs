import React from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";


const About = () => {
  const { name } = useParams() //! Extracting/destructuring "name" from params
  return (
    <div>
      <h2>WelCome to About page</h2>
      <h3>Name: {name}</h3>
      <Link to="/">Back to Home page</Link>
    </div>
  );
};

export default About;
