import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./About.css";

gsap.registerPlugin(ScrollTrigger);

const data = {
  formation: [
    { titre: "Licence Informatique", lieu: "ISTIC — Université de Tunis", annee: "2021 – 2024" },
    { titre: "Baccalauréat Sciences", lieu: "Lycée Khaznadar", annee: "2021" },
  ],
  experience: [
    { titre: "Développeur Front-end", lieu: "TechCorp Tunis — Stage", annee: "Été 2023" },
  ],
  certifications: [
    { titre: "React — The Complete Guide", lieu: "Udemy", annee: "2023" },
    { titre: "Three.js Journey", lieu: "Bruno Simon", annee: "2024" },
  ],
};

const cards = [
  { label: "Formation",      icon: "🎓", color: "#0d1b2a", key: "formation"      },
  { label: "Expérience",     icon: "💼", color: "#0a1f0f", key: "experience"     },
  { label: "Certifications", icon: "📜", color: "#1f1500", key: "certifications" },
];

// ✅ export default obligatoire ici
export default function About() {
  const cardsRef = useRef([]);
useEffect(() => {
  // ← on force d'abord la visibilité
  gsap.set(cardsRef.current, { opacity: 1, y: 0 });

  cardsRef.current.forEach((el, i) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 95%",   // ← déclenche plus tôt
        once: true,
      },
      opacity: 0,
      y: 50,
      duration: 0.6,
      delay: i * 0.15,
      ease: "power3.out",
    });
  });

  ScrollTrigger.refresh();   // ← important

  return () => ScrollTrigger.getAll().forEach((t) => t.kill());
}, []);

  return (
    <section id="about" className="about-section">
      <h2 className="about-title">À propos de moi</h2>
      <div className="about-grid">
        {cards.map((card, i) => (
          <div
            className="about-card"
            key={card.key}
            ref={(el) => (cardsRef.current[i] = el)}
          >
            <div className="card-header">
              <div className="card-icon" style={{ background: card.color }}>
                {card.icon}
              </div>
              <span className="card-label">{card.label}</span>
            </div>

            {data[card.key].map((entry, j) => (
              <div className="entry" key={j}>
                <p className="entry-title">{entry.titre}</p>
                <p className="entry-sub">{entry.lieu}</p>
                <p className="entry-year">{entry.annee}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}