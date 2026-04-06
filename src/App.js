import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Skills from "./components/Skills";
import About from "./components/About";

function App() {
  const [animationFinished, setAnimationFinished] = useState(false);

  const sectionStyle = {
    opacity: animationFinished ? 1 : 0,
    pointerEvents: animationFinished ? "auto" : "none",
    transition: "opacity 0.8s ease",
  };

  return (
    <>
      <Navbar />

      <Home onAnimationFinished={() => setAnimationFinished(true)} />

      {/* About — section séparée */}
      <section id="about" style={sectionStyle}>
        <About />
      </section>

      {/* Skills — section séparée */}
      <section id="skills" style={sectionStyle}>
        <Skills />
      </section>

      {/* Contact */}
      <section
        id="contact"
        style={{
          height: "100vh",
          background: "#111",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h2>Contactez-moi 📧</h2>
        <p>aziz.khalfet@example.com</p>
      </section>
    </>
  );
}

export default App;