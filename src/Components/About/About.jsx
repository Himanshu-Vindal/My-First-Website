import React from "react";
import "../About/About.css";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function About() {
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
    <div id="about">
      <div className="head-text" data-aos="fade-up">
        <p className="txt" data-aos="fade-up" >
          01.-&nbsp; &nbsp;&nbsp; WHO WE ARE
        </p>
        <h1 data-aos="fade-up">
          Stellar is a branding agency based in <br />
          Somewhere. We design thoughtful digital <br />
          experiences and beautiful brand aesthetics.
          <br />
        </h1>

        <p className="paragraph" data-aos="fade-up" >
          Quia iusto totam facilis ut atque quidem quis maiores iure. Facilis
          mollitia enim illo sed et
          <br /> totam commodi. Velit a recusandae sequi consequatur est
          dolorum. Eaque accusantium <br /> praesentium ut omnis. Laboriosam
          reprehenderit commodi assumenda.
        </p>
      </div>

      {/* flex-container starts */}

      <div className="flex-container" data-aos="fade-up">
        <div className="flex-item" data-aos="fade-up">
          <i class="fa-solid fa-bullseye fa-2xl planning-icon "></i>
          <h2>Planning</h2>
          <p>
            Vestibulum ante ipsum primis in faucibus orci luctus et <br /> ultrices
             posuere cubilia Curae; Donec  neque,  
           aliquam <br />ame ullamcorper sit amet ligula.
            
            massa, convallis a<br /> pellentesque nec, egestas non nisi. Nulla 
            porttitor accum <br />san tincidunt. Cras ultricies ligula sed magn 
            dictum porta.
          </p>
        </div>

        <div className="flex-item" data-aos="fade-up">
          <i class="fa-solid fa-mug-saucer fa-2xl branding-icon"></i>
          <h2>Branding</h2>
          <p>
          Vestibulum ante ipsum primis in faucibus orci luctus et <br /> ultrices
             posuere cubilia Curae; Donec  neque,  
           aliquam <br />ame ullamcorper sit amet ligula.
            
            massa, convallis a<br /> pellentesque nec, egestas non nisi. Nulla 
            porttitor accum <br />san tincidunt. Cras ultricies ligula sed magn 
            dictum porta.
          </p>
        </div>
      </div>
    
      <div className="flex-container"  data-aos="fade-up">
        <div className="flex-item" data-aos="fade-up">
          <i class="fa-solid fa-screwdriver-wrench fa-2xl implementation-icon "></i>
          <h2>Implementation</h2>
          <p>
          Vestibulum ante ipsum primis in faucibus orci luctus et <br /> ultrices
             posuere cubilia Curae; Donec  neque,  
           aliquam <br />ame ullamcorper sit amet ligula.
            
            massa, convallis a<br /> pellentesque nec, egestas non nisi. Nulla 
            porttitor accum <br />san tincidunt. Cras ultricies ligula sed magn 
            dictum porta.
          </p>
        </div>
        <div className="flex-item" data-aos="fade-up">
          <i class="fa-solid fa-book fa-2xl documentation-icon"></i>
          <h2>Documentation</h2>
          <p>
          Vestibulum ante ipsum primis in faucibus orci luctus et <br /> ultrices
             posuere cubilia Curae; Donec  neque,  
           aliquam <br />ame ullamcorper sit amet ligula.
            
            massa, convallis a<br /> pellentesque nec, egestas non nisi. Nulla 
            porttitor accum <br />san tincidunt. Cras ultricies ligula sed magn 
            dictum porta.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
