import React from "react";
import "../Services/Services.css";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Services() {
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
    <div className="services" id="services">
     
      <div className="description" data-aos="fade-up">
      <p>02.- &nbsp; &nbsp;&nbsp; WHAT WE DO</p>
        <h1>
          Our services are tailored to make your <br /> business grow and stand
          out.
        </h1>
        <p>
          Quia iusto totam facilis ut atque quidem quis maiores iure. Facilis
          mollitia enim illo <br />
          sed et totam commodi. Velit a recusandae sequi consequatur est
          dolorum. Eaque
          <br /> accusantium praesentium ut omnis. Laboriosam reprehenderit
          commodi assumenda.
        </p>
      </div>
<div className="dvs"  data-aos="fade-up">
      <div className=" dv" data-aos="fade-up">
        <h1>01</h1>
        <h2>Brand Identity</h2>
        <p>
          Sit ut cum molestiae. Dolore ducimus qui quasi. Fugiat consequatur sit
          vel illum vel et a delectus.  sequi vitae voluptatem perspiciatis
          eligendi. Voluptatibus optio natus asperiores est commodi amet quia
          architecto. Dolores necessitatibus et.
        </p>
      </div>

      <div className=" dv" data-aos="fade-up">
        <h1>02</h1>
        <h2>Illustration</h2>
        <p>
          Sit ut cum molestiae. Dolore ducimus qui quasi. Fugiat consequatur sit
          vel illum vel et a delectus. sequi vitae voluptatem perspiciatis
          eligendi. Voluptatibus optio natus asperiores est commodi amet quia
          architecto. Dolores necessitatibus et.
        </p>
      </div>

      <div className=" dv" data-aos="fade-up">
        <h1>03</h1>
        <h2>Web Design</h2>
        <p>
          Sit ut cum molestiae. Dolore ducimus qui quasi. Fugiat consequatur sit
          vel illum vel et a delectus.  sequi vitae voluptatem perspiciatis
          eligendi. Voluptatibus optio natus asperiores est commodi amet quia
          architecto. Dolores necessitatibus et.
        </p>
      </div>

      <div className=" dv dv4" data-aos="fade-up">
        <h1>04</h1>
        <h2>Product Strategy</h2>
        <p>
          Sit ut cum molestiae. Dolore ducimus qui quasi. Fugiat consequatur sit
          vel illum vel et a delectus. sequi vitae voluptatem perspiciatis
          eligendi. Voluptatibus optio natus asperiores est commodi amet quia
          architecto. Dolores necessitatibus et.
        </p>
      </div>

      <div className=" dv dv5" data-aos="fade-up">
        <h1>05</h1>
        <h2>UI/UX Design</h2>
        <p>
          Sit ut cum molestiae. Dolore ducimus qui quasi. Fugiat consequatur sit
          vel illum vel et a delectus. sequi vitae voluptatem perspiciatis
          eligendi. Voluptatibus optio natus asperiores est commodi amet quia
          architecto. Dolores necessitatibus et.
        </p>
      </div>
      <div className=" dv dv6" data-aos="fade-up">
        <h1>06</h1>
        <h2>Mobile Design</h2>
        <p>
          Sit ut cum molestiae. Dolore ducimus qui quasi. Fugiat consequatur sit
          vel illum vel et a delectus. sequi vitae voluptatem perspiciatis
          eligendi. Voluptatibus optio natus asperiores est commodi amet quia
          architecto. Dolores necessitatibus et.
        </p>
      </div>
      </div>
    </div>
  );
}

export default Services;
