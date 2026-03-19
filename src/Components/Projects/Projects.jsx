import React from "react";
import Card from "../Card/Card";
import "./Projects.css";
import va from "../../assets/va.png";
import fw from "../../assets/fw.png";
import ise from "../../assets/ise.png";
import br from "../../assets/br.png";
import tti from "../../assets/tti.png";
import cb from "../../assets/cb.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

function Projects() {
  const projectList = [
    {
      title: "PERSONAL HEALTH MONITOR",
      image: va,
      description:
        "A smart dashboard that tracks key health metrics, visualizes trends, and helps users monitor daily wellness in one place.",
      techStack: ["React", "Node.js", "Express", "MongoDB"],
    },
    {
      title: "AI POWERED TIME PREDICTOR",
      image: fw,
      description:
        "A machine-learning tool that predicts completion time for tasks and workflows based on historical patterns and input conditions.",
      techStack: ["React.js", "Node.js", "Express", "MongoDB"],
    },
    {
      title: "AI CHATBOT",
      image: cb,
      description:
        "An intelligent assistant that answers user questions in real time with context-aware responses for improved user engagement.",
      techStack: ["Python", "HTML", "CSS", "OpenAI API"],
    },
    {
      title: "CarBon Measure",
      image: tti,
      description:
        "A sustainability platform to estimate and analyze carbon footprint from activities, helping users make eco-friendly decisions.",
      techStack: ["React.js", "Node.js", "Bootstrap", "MongoDB"],
    },
    {
      title: "Smart Power Distribution",
      image: br,
      description:
        "An optimization system that improves electricity distribution efficiency and reduces power loss using smart control logic.",
      techStack: ["React.js", "Node.js", "Express", "TailWind"],
    },
  ];

  useGSAP(() => {
    const projectsTimeline = gsap.timeline({
      defaults: {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      },
      scrollTrigger: {
        trigger: "#projects",
        start: "top 78%",
        once: true,
      },
    });

    projectsTimeline.from("#para", {}).from(".slider", { y: 18 }, "-=0.25");
  });
  return (
    <div id="projects">
      <h1 id="para">2+ YEARS EXPERIENCED IN PROJECTS</h1>
      <div className="slider">
        {projectList.map((project) => (
          <Card
            key={project.title}
            title={project.title}
            image={project.image}
            description={project.description}
            techStack={project.techStack}
          />
        ))}
      </div>
    </div>
  );
}

export default Projects;
