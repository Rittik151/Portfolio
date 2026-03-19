import React from "react";
import "./Skills.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    title: "Programming Languages",
    icon: "</>",
    color: "#e06c75",
    skills: ["C", "C++", "Java", "JavaScript"],
  },
  {
    title: "Frontend Development",
    icon: "🎨",
    color: "#61afef",
    skills: ["HTML", "CSS", "React.js"],
  },
  {
    title: "Backend Development",
    icon: "⚙️",
    color: "#98c379",
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    icon: "🗄️",
    color: "#e5c07b",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Core Concepts",
    icon: "🧠",
    color: "#c678dd",
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming"],
  },
  {
    title: "Tools",
    icon: "🛠️",
    color: "#7ad7ea",
    skills: ["Git", "GitHub", "VS Code"],
  },
];

function Skills() {
  useGSAP(() => {
    const skillsTimeline = gsap.timeline({
      defaults: {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      },
      scrollTrigger: {
        trigger: "#skills",
        start: "top 78%",
      },
    });

    skillsTimeline
      .from(".skills-title", {})
      .from(".skill-category", { stagger: 0.12 }, "-=0.25");
  });

  return (
    <div id="skills">
      <div className="skills-title">
        <div className="skills-title-text">
          <span className="skills-title-accent">My</span>&nbsp;Skills
        </div>
        <div className="skills-title-bar" />
      </div>

      <div className="skills-grid">
        {categories.map((cat) => (
          <div className="skill-category" key={cat.title}>
            <div className="category-header">
              <span className="category-icon" style={{ color: cat.color }}>
                {cat.icon}
              </span>
              <h3 className="category-title" style={{ color: cat.color }}>
                {cat.title}
              </h3>
            </div>
            <div className="skill-pills">
              {cat.skills.map((skill) => (
                <span
                  className="skill-pill"
                  key={skill}
                  style={{
                    borderColor: cat.color,
                    boxShadow: `0 0 0 0 ${cat.color}`,
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.boxShadow = `0 0 10px ${cat.color}88`)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.boxShadow = `0 0 0 0 ${cat.color}`)
                  }
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
