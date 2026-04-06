import React, { useEffect, useRef, useState } from "react";

export default function Home({ onAnimationFinished }) {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const finishedRef = useRef(false);

  // === Charger toutes les images ===
  useEffect(() => {
    const loadedImages = [];
    for (let i = 0; i <= 40; i++) {
      const img = new Image();
      img.src = `/animation/${i.toString().padStart(4, "0")}.png`;
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // === Animation au scroll (canvas) ===
  useEffect(() => {
    if (images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const totalFrames = images.length - 1;
    const homeHeight = window.innerHeight;

    const drawFrame = () => {
      const scrollTop = window.scrollY;
      const clamped = Math.max(0, Math.min(scrollTop, homeHeight));
      const scrollFraction = homeHeight === 0 ? 0 : clamped / homeHeight;
      const frameIndex = Math.min(
        totalFrames,
        Math.floor(scrollFraction * totalFrames)
      );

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

        // texte
        ctx.font = "bold 50px Arial";
        ctx.fillStyle = `rgba(255,255,255,${0.8 + scrollFraction * 0.2})`;
        ctx.textAlign = "center";
        ctx.fillText(
          "Hi, je m'appelle Aziz 👋",
          canvas.width / 2,
          canvas.height / 4
        );

        // image centrée
        const scale = Math.min(
          canvas.width / img.width,
          canvas.height / img.height
        );
        const x = canvas.width / 2 - (img.width / 2) * scale;
        const y = canvas.height / 2 - (img.height / 2) * scale;
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      }

      // dernière frame → notifie App.jsx
      if (frameIndex >= totalFrames && !finishedRef.current) {
        finishedRef.current = true;
        onAnimationFinished?.();
      }
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame();
    };

    const handleScroll = () => {
      drawFrame();
      if (!finishedRef.current && window.scrollY > homeHeight) {
        window.scrollTo(0, homeHeight - 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [images, onAnimationFinished]);

  return (
    <>
      {/* Canvas fixe en fond */}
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
        }}
      />

      {/* Section home */}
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
    </>
  );
}