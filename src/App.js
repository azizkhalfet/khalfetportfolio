import React, { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";

function App() {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [animationFinished, setAnimationFinished] = useState(false);
  const finishedRef = useRef(false); // mutable ref pour check dans les handlers

  // === Charger toutes les images ===
  useEffect(() => {
    const loadedImages = [];
    for (let i = 0; i <= 40; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(4, "0"); // ex: 0000 ... 0040
      img.src = `/animation/${frameNumber}.png`;
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // === Animation au scroll (canvas) ===
  useEffect(() => {
    if (images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const totalFrames = images.length - 1; // 40 si images.length === 41
    const homeHeight = window.innerHeight;

    // redimensionne le canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(); // redraw après resize
    };

    // dessine la frame correspondant au scroll
    const drawFrame = () => {
      const scrollTop = window.scrollY;
      // on ne tient compte que du scroll dans la section home (0..homeHeight)
      const clamped = Math.max(0, Math.min(scrollTop, homeHeight));
      const scrollFraction = homeHeight === 0 ? 0 : clamped / homeHeight;
      const frameIndex = Math.min(totalFrames, Math.floor(scrollFraction * totalFrames));

      const img = images[frameIndex];
      if (img && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // halo lumineux
        const lightRadius = 150 + scrollFraction * 100;
        const lightAlpha = 0.08 + scrollFraction * 0.25;
        ctx.fillStyle = `rgba(255,255,255,${lightAlpha})`;
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2, lightRadius, 0, Math.PI * 2);
        ctx.fill();

        // texte (optionnel)
        ctx.font = "bold 50px Arial";
        ctx.fillStyle = `rgba(255,255,255,${0.8 + scrollFraction * 0.2})`;
        ctx.textAlign = "center";
        ctx.fillText("Hi, je m'appelle Aziz 👋", canvas.width / 2, canvas.height / 4);

        // dessiner image centrée en conservant ratio
        const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
        const x = canvas.width / 2 - (img.width / 2) * scale;
        const y = canvas.height / 2 - (img.height / 2) * scale;
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      }

      // si on est sur la dernière frame, on marque terminé
      if (frameIndex >= totalFrames && !finishedRef.current) {
        finishedRef.current = true;
        setAnimationFinished(true);
        // on ne force pas de scroll ici ; on autorise simplement la page à continuer
        // (les handlers qui bloquaient vont utiliser finishedRef.current)
      }
    };

    // gestion du scroll :
    //  - on dessine à chaque scroll
    //  - si animation non terminée, on empêche d'aller au-delà de homeHeight
    const handleScroll = () => {
      drawFrame();
      if (!finishedRef.current && window.scrollY > homeHeight) {
        // ramène l'utilisateur juste avant la sortie de la section Home
        window.scrollTo(0, homeHeight - 1);
      }
    };

    // listeners
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", resizeCanvas);
    // initial draw
    resizeCanvas();

    // cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", resizeCanvas);
    };
    // IMPORTANT : dépend seulement de "images" (évite de recréer l'effet quand animationFinished change)
  }, [images]);

  return (
    <>
      <Navbar />

      {/* canvas en fond */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: -1,
          background: "#000",
          transition: "opacity 0.6s ease",
          
        }}
      />

      {/* home */}
      <section
        id="home"
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
          fontSize: "2rem",
        }}
      >
        <div>
          <h1>Bienvenue sur mon Portfolio 🚀</h1>
          <p>Fais défiler pour découvrir mes compétences</p>
        </div>
      </section>

      {/* skills : on affiche / active normalement dès que animationFinished est true */}
      <section
        id="skills"
        style={{
          opacity: animationFinished ? 1 : 0,
          pointerEvents: animationFinished ? "auto" : "none",
          transition: "opacity 0.8s ease",
        }}
      >
        <Skills />
      </section>

      {/* contact */}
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
