import React from "react";
import "../Banner/banner.css";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Link,
  Button,
  Element,
  Events,
  animateScroll as scroll,
  scrollSpy,
} from "react-scroll";

function Banner() {
  function fn(e) {
    e.preventDefault();
  }

  useEffect(() => {
    AOS.init({
      disable: "phone",
      duration: 700,
      easing: "ease-out-cubic",
    });
  }, []);
  return (
    <div className="banner" id="Home">
      <div className="bnr" data-aos="fade-up" data-aos-delay="1300">
        <h1>
          We provide creative<br></br> solutions to turn your<br></br> ideas
          into digital reality
        </h1>
        <button className="btn">
          <Link to="about" spy={true} smooth={true} offset={0} duration={500}>
            More About Us <i className="fa-solid fa-arrow-right "></i>
          </Link>
        </button>
      </div>

      {/* ...Social-Media icon...  */}

      <div className="social-media">
        <a href="">
          <i className="fa-brands fa-facebook-f  " id="fb"></i>
          <span className="facebook">Facebook</span>
        </a>
        <a href="">
          <i className="fa-brands fa-twitter"></i>
          <span className="twitter">Twitter</span>
        </a>
        <a href="">
          <i className="fa-brands fa-instagram"></i>
          <span className="instagram">Instagram</span>
        </a>
        <a href="">
          <i className="fa-brands fa-linkedin-in"></i>
          <span className="linkedin">LinkedIn</span>
        </a>
        <a href="">
          <i className="fa-brands fa-whatsapp"></i>
          <span className="whatsapp">Whatsapp</span>
        </a>
      </div>
    </div>
  );
}

export default Banner;
