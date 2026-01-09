import React from "react";

import Navbar from "../../src/Components/navbar/Navbar";
import Banner from "../../src/Components/Banner/banner";
import About from "../Components/About/About";
import Services from "../Components/Services/Services";
import Works from "../Components/Works/Works";
import Contact from "../Components/Contact/Contact"
import Admin from "./Admin Panel/Admin";
import Ram from "./Ram";

function Starter() {
  return (
    <>

    {/* <Admin></Admin> */}
    {/* <Ram></Ram> */}
    
      <Navbar></Navbar>
      <Banner></Banner>
      

      <About></About>
      <Services></Services>
      <Works></Works>
      <Contact></Contact>


    </>
  );
}

export default Starter;
