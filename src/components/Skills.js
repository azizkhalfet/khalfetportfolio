import React from "react";
import "./Skills.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  React.useEffect(() => {
    gsap.from(".skill-card", {
      scrollTrigger: {
        trigger: ".skills-section",
        start: "top 80%",
      },
      opacity: 0,
      y: 100,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
    });
    ScrollTrigger.refresh();
  }, []);

  return (
    <section id="skills" className="skills-section">
      <h2>💻 Mes Compétences</h2>
      <div className="skills-container">
        <div className="skill-card">
          <img src="/icons/html.jpg" alt="HTML" />
          <p>HTML5</p>
        </div>
        <div className="skill-card">
          <img src="/icons/css.jpg" alt="CSS" />
          <p>CSS3</p>
        </div>
        <div className="skill-card">
          <img src="/icons/JavaScript.jpg" alt="JavaScript" />
          <p>JavaScript</p>
        </div>
        <div className="skill-card">
          <img src="/icons/react.png" alt="React" />
          <p>React</p>
        </div>
        <div className="skill-card">
          <img src="/icons/blender.png" alt="Blender" />
          <p>Blender</p>
        </div>
        <div className="skill-card">
          <img src="/icons/threejs.png" alt="Three.js" />
          <p>Three.js</p>
        </div>
      </div>
    </section>
  );
}
