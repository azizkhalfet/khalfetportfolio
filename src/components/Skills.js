import React, { useEffect, useRef } from "react";
import "./Skills.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { src: "/icons/html.jpg",       alt: "HTML",       label: "HTML5"      },
  { src: "/icons/css.jpg",        alt: "CSS",        label: "CSS3"       },
  { src: "/icons/JavaScript.jpg", alt: "JavaScript", label: "JavaScript" },
  { src: "/icons/react.png",      alt: "React",      label: "React"      },
  { src: "/icons/blender.png",    alt: "Blender",    label: "Blender"    },
  { src: "/icons/threejs.png",    alt: "Three.js",   label: "Three.js"   },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const cardsRef   = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current;

    // 1. S'assurer que les cartes sont visibles dès le départ
    gsap.set(cards, { opacity: 1, y: 0 });

    // 2. Animation d'entrée : fade-in + montée
    gsap.from(cards, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,           // ne joue qu'une seule fois
      },
      opacity: 0,
      y: 80,
      duration: 0.7,
      stagger: 0.15,
      ease: "power3.out",
    });

    // 3. Rotation des logos pendant le scroll
    cards.forEach((card) => {
      const img = card.querySelector("img");
      gsap.to(img, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,         // lie la rotation à la vitesse du scroll
        },
        rotation: 360,
        ease: "none",
      });
    });

    ScrollTrigger.refresh();

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section id="skills" className="skills-section" ref={sectionRef}>
      <h2>💻 Mes Compétences</h2>
      <div className="skills-container">
        {skills.map((skill, i) => (
          <div
            className="skill-card"
            key={skill.alt}
            ref={(el) => (cardsRef.current[i] = el)}
          >
            <div className="skill-img-wrapper">
              <img src={skill.src} alt={skill.alt} />
            </div>
            <p>{skill.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}