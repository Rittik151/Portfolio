import React from "react";
import "./Certificates.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const certificateList = [
  {
    title: "Google Analytics Certificate",
    issuer: "Google",
    description:
      "Certification focused on Google Analytics fundamentals, reporting workflows, and performance measurement for digital products.",
    href: "/certificates/Google_Analytics_certificate.pdf",
  },
  {
    title: "Introduction To Generative AI Studio",
    issuer: "Google Cloud",
    description:
      "Certificate covering foundational concepts of generative AI workflows, prompting patterns, and Google Cloud AI Studio tools.",
    href: "/certificates/Introduction_Generative_AI_Studio_Google_Cloud.pdf",
  },
  {
    title: "Compiler Design",
    issuer: "NPTEL",
    description:
      "NPTEL certification covering lexical analysis, parsing techniques, semantic analysis, intermediate code generation, and compiler optimization strategies.",
    href: "/certificates/Compiler_Design_certificate.pdf",
  },
  {
    title: "Full Stack Web Development",
    issuer: "Training",
    description:
      "Certificate of completion for full stack web development training, covering front-end and back-end technologies, REST APIs, and deployment workflows.",
    href: "/certificates/full_stack_web_certificate.pdf",
  },
];

function Certificates() {
  useGSAP(() => {
    const certificatesTimeline = gsap.timeline({
      defaults: {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      },
      scrollTrigger: {
        trigger: "#certificates",
        start: "top 78%",
      },
    });

    certificatesTimeline
      .from(".certificates-eyebrow", {})
      .from(".certificates-title", {}, "-=0.35")
      .from(".certificates-subtitle", {}, "-=0.35")
      .from(".certificate-item", { stagger: 0.12 }, "-=0.2");
  });

  return (
    <section id="certificates">
      <div className="certificates-header">
        <p className="certificates-eyebrow">CERTIFICATIONS</p>
        <h2 className="certificates-title">My Certificates</h2>
        <p className="certificates-subtitle">
          Verified learning milestones that reflect continued growth across
          analytics and generative AI.
        </p>
      </div>

      <div className="certificates-grid">
        {certificateList.map((certificate) => (
          <div className="certificate-item" key={certificate.title}>
            <article className="certificate-card">
              <div className="certificate-badge">Certificate</div>
              <h3>{certificate.title}</h3>
              <p className="certificate-issuer">
                Issued by {certificate.issuer}
              </p>
              <p className="certificate-description">
                {certificate.description}
              </p>
              <div className="certificate-actions">
                <a
                  className="certificate-link"
                  href={certificate.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Certificate
                </a>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
