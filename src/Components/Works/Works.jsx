import React from "react";
import "../Works/Works.css";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import user1 from "../../assets/user1.jpg.webp";
import user2 from "../../assets/user2.jpg.webp";

import icon_atom from "../../assets/icon-atom.svg";
import icon_dropbox from "../../assets/icon-dropbox.svg";
import icon_firefox from "../../assets/icon-firefox.svg";
import icon_github from "../../assets/icon-github.svg";
import icon_mozilla from "../../assets/icon-mozilla.svg";
import icon_linux from "../../assets/icon-linux.svg";
import icon_ubuntu from "../../assets/icon-ubuntu.svg";
import icon_sass from "../../assets/icon-sass.svg";

import CountUp from "react-countup";

import ScrollTrigger from "react-scroll-trigger";

import lamp from "../../assets/lamp.jpg.webp";
import fuji from "../../assets/fuji.jpg.webp";
import woodcraft from "../../assets/woodcraft.jpg.webp";
import droplet from "../../assets/droplet.jpg.webp";
import shutterbug from "../../assets/shutterbug.jpg.webp";
import minimalismo from "../../assets/minimalismo.jpg.webp";
import film from "../../assets/film.jpg.webp";
import skaterboy from "../../assets/skaterboy.jpg.webp";
import { useCallback } from "react";
import { renderer } from "react-dom";
import ImageViewer from "react-simple-image-viewer";

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Show from "../Banner/show";
// import { useNavigate } from "react-router-dom";

// const navigate =useNavigate();


function Works() {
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

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    loop: true,
    autoplay: true,
  };

  const [start, setStart] = useState(false);

  const [currentImage, setCurrentImage] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const images = [
    lamp,
    fuji,
    woodcraft,
    droplet,
    shutterbug,
    minimalismo,
    film,
    skaterboy,
  ];

  const openImageViewer = useCallback((index) => {
    setCurrentImage(index);
    setIsViewerOpen(true);
  }, []);

  const closeImageViewer = () => {
    setCurrentImage(0);
    setIsViewerOpen(false);
  };

  return (
    <>
      <div className="wrapper" id="wrapper">
        <div>
          {isViewerOpen && (
            <ImageViewer
              src={images}
              currentIndex={currentImage}
              disableScroll={false}
              closeOnClickOutside={true}
              onClose={closeImageViewer}
            />
          )}
        </div>

        <div className="works">
          <div className="work-text" data-aos="fade-up">
            <p>03.- &nbsp; &nbsp;&nbsp; RECENT WORKS</p>
            <h1>
              Here are some of our favorite projects we <br /> have done lately.
              Feel free to check them <br /> out.
            </h1>
          </div>

          {/* ...Project image overlay starts */}

          <div className="projects" data-aos="fade-up">
            <div className="lamp">
              <img src={lamp} alt="" />
              <div className="caption">
                <h3>Lamp</h3>
                <p>Web Design</p>
                <button
                  title="Lamp"
                  className="plus"
                  onClick={() => openImageViewer(0)}
                >
                  +
                </button>
                <button className="project-link">Project Link</button>
              </div>
            </div>

            <div className="fuji">
              <img src={fuji} alt="" />
              <div className="caption">
                <h3>Fuji</h3>
                <p>Branding</p>
                <button
                  title="Fuji"
                  className="plus"
                  onClick={() => openImageViewer(1)}
                >
                  +
                </button>
                <button className="project-link">Project Link</button>
              </div>
            </div>

            <div className="woodcraft">
              <img src={woodcraft} alt="" />
              <div className="caption">
                <h3>Woodraft</h3>
                <p>Web Design</p>
                <button
                  title="Woodcraft"
                  className="plus"
                  onClick={() => openImageViewer(2)}
                >
                  +
                </button>
                <button className="project-link">Project Link</button>
              </div>
            </div>

            <div className="droplet">
              <img src={droplet} alt="" />
              <div className="caption">
                <h3>Droplet</h3>
                <p>Web Development</p>
                <button
                  title="DropletLamp"
                  className="plus"
                  onClick={() => openImageViewer(3)}
                >
                  +
                </button>
                <button className="project-link">Project Link</button>
              </div>
            </div>

            <div className="shutterbug">
              <img src={shutterbug} alt="" />
              <div className="caption">
                <h3>Shutterbug</h3>
                <p>Web Design</p>
                <button
                  title="Shutterbug"
                  className="plus"
                  onClick={() => openImageViewer(4)}
                >
                  +
                </button>
                <button className="project-link">Project Link</button>
              </div>
            </div>

            <div className="minimalismo">
              <img src={minimalismo} alt="" />
              <div className="caption">
                <h3>Minimalismo</h3>
                <p>UX Design</p>
                <button
                  title="Minimalismo"
                  className="plus"
                  onClick={() => openImageViewer(5)}
                >
                  +
                </button>
                <button className="project-link">Project Link</button>
              </div>
            </div>

            <div className="film">
              <img src={film} alt="" />
              <div className="caption">
                <h3>Film</h3>
                <p>Branding</p>
                <button
                  title="Film"
                  className="plus"
                  onClick={() => openImageViewer(6)}
                >
                  +
                </button>
                <button className="project-link">Project Link</button>
              </div>
            </div>

            <div className="skaterboy">
              <img src={skaterboy} alt="" />
              <div className="caption">
                <h3>Skaterboy</h3>
                <p>Web Design</p>

                <button
                  title="Skaterboy"
                  className="plus"
                  onClick={() => openImageViewer(7)}
                >
                  +
                </button>

                {/* <BrowserRouter>
                <Routes>
                  <Route path="/show" element={<Show/>} className="plus">

                  </Route>
                </Routes>
              </BrowserRouter> */}

                <button className="project-link">Project Link</button>
              </div>
            </div>
            {/*    */}
          </div>
          {/* here image overlay ends */}
        </div>

        <div className="slide-title">
          <h2>What Clients Are Saying...</h2>
        </div>

        <div className="outer">
          <Slider {...settings} className="slider">
            <div className="div1">
              <div className="text-left">
                <span className="quotes">“</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur <br /> adipisicing
                  elit. Cum deserunt cumque <br />
                  veritatis quos, iste, eius ratione blanditiis
                  <br />
                  itaque, eum explicabo consequuntur hic
                  <br /> itaque, eum explicabo consequuntur sit.
                </p>

                <img src={user1} alt="" />
                <h3>Satya Nadella</h3>

                <p id="ceo">CEO,Microsoft</p>
              </div>

              <div className="text-right">
                <span className="quotes">“</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur <br /> adipisicing
                  elit. Cum deserunt cumque <br />
                  veritatis quos, iste, eius ratione blanditiis
                  <br />
                  itaque, eum explicabo consequuntur hic
                  <br /> itaque, eum explicabo consequuntur sit.
                </p>

                <img src={user2} alt="" />
                <h3>Sundar Pichai</h3>

                <p id="ceo">CEO,Google</p>
              </div>
            </div>
            <div className="div2">
              <div className="text-left">
                <span className="quotes">“</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur <br /> adipisicing
                  elit. Cum deserunt cumque <br />
                  veritatis quos, iste, eius ratione blanditiis
                  <br />
                  itaque, eum explicabo consequuntur hic
                  <br /> itaque, eum explicabo consequuntur sit.
                </p>

                <img src={user1} alt="" />
                <h3>Satya Nadella</h3>

                <p id="ceo">CEO,Microsoft</p>
              </div>

              <div className="text-right">
                <span className="quotes">“</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur <br /> adipisicing
                  elit. Cum deserunt cumque <br />
                  veritatis quos, iste, eius ratione blanditiis
                  <br />
                  itaque, eum explicabo consequuntur hic
                  <br /> itaque, eum explicabo consequuntur sit.
                </p>

                <img src={user2} alt="" />
                <h3>Sundar Pichai</h3>

                <p id="ceo">CEO,Google</p>
              </div>
            </div>

            <div className="div3">
              <div className="text-left">
                <span className="quotes">“</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur <br /> adipisicing
                  elit. Cum deserunt cumque <br />
                  veritatis quos, iste, eius ratione blanditiis
                  <br />
                  itaque, eum explicabo consequuntur hic
                  <br /> itaque, eum explicabo consequuntur sit.
                </p>

                <img src={user1} alt="" />
                <h3>Satya Nadella</h3>

                <p id="ceo">CEO,Microsoft</p>
              </div>

              <div className="text-right">
                <span className="quotes">“</span>
                <p>
                  Lorem ipsum dolor sit amet, consectetur <br /> adipisicing
                  elit. Cum deserunt cumque <br />
                  veritatis quos, iste, eius ratione blanditiis
                  <br />
                  itaque, eum explicabo consequuntur hic
                  <br /> itaque, eum explicabo consequuntur sit.
                </p>

                <img src={user2} alt="" />
                <h3>Sundar Pichai</h3>

                <p id="ceo">CEO,Google</p>
              </div>
            </div>
          </Slider>
        </div>

        <div className="clientsbox">
          <div className="clients-text" data-aos="fade-up">
            <p>04.-&nbsp; &nbsp;&nbsp; SELECTED CLIENTS</p>
            <h1>
              Here are some of the brands we have had
              <br /> the priviledge to work with.
            </h1>
          </div>

          <div className="brand-logos">
            <div>
              <img src={icon_atom} alt="" />
            </div>
            <div>
              <img src={icon_dropbox} alt="" />
            </div>
            <div>
              <img src={icon_firefox} alt="" />
            </div>
            <div>
              <img src={icon_github} alt="" />
            </div>
            <div>
              <img src={icon_mozilla} alt="" />
            </div>
            <div>
              <img src={icon_linux} alt="" />
            </div>
            <div>
              <img src={icon_ubuntu} alt="" />
            </div>
            <div>
              <img src={icon_sass} alt="" />
            </div>
          </div>
        </div>

        <ScrollTrigger
          onEnter={() => setStart(true)}
          onExit={() => setStart(false)}
        >
          <div className="counter">
            <div className="count-div">
              {start && (
                <h1>
                  <CountUp start={0} end={213}></CountUp>
                </h1>
              )}
              <h3>PROJECTS COMPLETED</h3>
            </div>
            <div className="count-div">
              {start && (
                <h1>
                  {" "}
                  <CountUp start={0} end={179}>
                    {" "}
                  </CountUp>
                </h1>
              )}
              <h3>HAPPY CLIENTS</h3>
            </div>
            <div className="count-div">
              {start && (
                <h1>
                  {" "}
                  <CountUp start={0} end={35}>
                    {" "}
                  </CountUp>
                </h1>
              )}
              <h3>AWARDS RECEIVED</h3>
            </div>
            <div className="count-div">
              {start && (
                <h1>
                  <CountUp start={1500} end={2319}></CountUp>
                </h1>
              )}

              <h3>CUPS OF COFFEE</h3>
            </div>
          </div>
        </ScrollTrigger>
      </div>
    </>
  );
}

export default Works;
