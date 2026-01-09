// import React from "react";
import "../navbar/Navbar.css";
import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import logo from '../../assets/logo.png'

function Navbar() {
  const handleSetActive = (to) => {
    console.log(to);
  };
  const [nav, setNav] = useState(false);

useEffect(()=>{

  window.addEventListener('scroll', () => {
window.scrollY>500 ? setNav(true) : setNav(false)

    })

},[])
return (



    <>
<nav id="navbar" className={`${nav ? "dark-nav" : ''}`}>
        <img src={logo} className="logo"/>

        <ul id="nav-list">
          <li>
            <Link
              activeClass="active"
              to="Home"
              spy={true}
              smooth={true}
              offset={0}
              duration={500}
              onSetActive={handleSetActive}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              activeClass="active"
              to="about"
              spy={true}
              smooth={true}
              offset={50}
              duration={500}
              onSetActive={handleSetActive}
            >
              About
            </Link>
          </li>

          <li>
            <Link
              activeClass="active"
              to="services"
              spy={true}
              smooth={true}
              offset={50}
              duration={500}
              onSetActive={handleSetActive}
            >
              Services
            </Link>
          </li>

          <li>
            <Link
              activeClass="active"
              to="wrapper"
              spy={true}
              smooth={true}
              offset={50}
              duration={500}
              onSetActive={handleSetActive}
            >
              Works
            </Link>
          </li>

          <li>
            <Link
              activeClass="active"
              to="test1"
              spy={true}
              smooth={true}
              offset={50}
              duration={500}
              onSetActive={handleSetActive}
            >
              Contact
            </Link>
          </li>
        </ul>

        <div id="hamburger">
          <span className="bar bar1"></span>
          <span className="bar bar2"></span>
          <span className="bar bar3"></span>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
