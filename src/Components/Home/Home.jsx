import React from "react";
import "./Home.css";
import man from "../../assets/image.png";
import { Typewriter } from "react-simple-typewriter";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Home() {
  useGSAP(() => {
    let tl1 = gsap.timeline();
    tl1.from(".homebadge", {
      y: 30,
      duration: 0.7,
      opacity: 0,
    });
    tl1.from(".line1", {
      y: 80,
      duration: 1,
      opacity: 0,
    });
    tl1.from(".line2", {
      y: 80,
      duration: 1,
      opacity: 0,
    });
    tl1.from(".line3", {
      y: 80,
      duration: 1,
      opacity: 0,
    });
    tl1.from(
      ".homeintro",
      {
        y: 30,
        duration: 0.8,
        opacity: 0,
      },
      "-=0.5",
    );
    tl1.from(
      ".homedivider",
      {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.6,
        opacity: 0,
      },
      "-=0.4",
    );
    tl1.from(
      ".homefocus",
      {
        y: 20,
        duration: 0.6,
        opacity: 0,
      },
      "-=0.3",
    );
    gsap.from(".righthome img", {
      x: 160,
      duration: 1.2,
      opacity: 0,
    });
  });
  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedetails">
          <p className="homebadge">CSE Student | Web Developer</p>
          <div className="line1">HELLO, I&apos;M</div>
          <div className="line2">RITTIK PANDIT</div>
          <div className="line3">
            <span>
              <Typewriter
                words={["WEB DEVELOPER", "SOFTWARE DEVELOPER", "EDITOR"]}
                loop
                cursor
                cursorStyle="|"
                typeSpeed={100}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </div>
          <p className="homeintro">
            Passionate Full Stack Web Developer skilled in building scalable web
            applications using modern frontend and backend technologies.
            <br />
            BTech Computer Science student at Lovely Professional University,
            continuously learning new tools and technologies to improve my
            development skills.
          </p>
          <div className="homedivider" />
        </div>
      </div>

      <div className="righthome">
        <img src={man} alt="" />
      </div>
    </div>
  );
}

export default Home;
