import React from "react";
import "../Contact/Contact.css";
import icon_arrow_up from '../../assets/icon-arrow-up.svg' 




function Contact() {

  function topFunction() {
  document.body.scrollTop = 0;          
  document.documentElement.scrollTop = 0;
}
  return (
    <div className="contact" id="contact">
      <div className="contact-text" data-aos="fade-up">
        <p>05.-&nbsp; &nbsp;&nbsp; GET IN TOUCH</p>
        <h1>
          Have an idea or an epic project in mind? <br /> Talk to us. Let’s work
          together and make <br /> something great. Drop us a line at
        </h1>
        <h2>hello@stellar.com</h2>
      </div>

      <div className="foot">
        <div className="find">
          <h3>WHERE TO FIND US</h3>
          <p>
            1600 Amphitheatre Parkway  Mountain View, California 
            94043 US
          </p>
        </div>
        <div className="follow">
          <h3>FOLLOW US</h3>
          <p>
            Facebook <br /> Twitter <br /> Instagram
          </p>
        </div>
        <div className="contact-us">
          <h3>CONTACT US</h3>
          <p>
            info@stellar.com
            <br /> +197 543 2345
            <br /> +197 123 9876
          </p>
        </div>
      </div>

      <div className="form">
        <button className="btn2">
          Let's Talk <i class="fa-solid fa-arrow-right "></i>
        </button>
        <div className="subscribe">
          <h2>SUBSCRIBE</h2>

          <input type="email" name="" id="" placeholder="Email Address" />
          <input type="submit" value="SUBSCRIBE" onClick={()=>document.getElementById("submitting").innerText="Submitting..." } />
          <p id="submitting"></p>
        </div>
      </div>
      <div className="copyright">
      <h4>
        Copyright ©2024 All rights reserved | This template is made by ❤ <span>Himanshu
        vindal</span> 
      </h4>
      <button onClick={topFunction}  title="Back to Top">
      <img src={icon_arrow_up} alt="" />
      </button>
      </div>
      
    </div>
  );
}

export default Contact;
