import React from "react";
import "./Navbar.css";
import "./Skills";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Aziz Khalfet</div>
      <ul className="nav-links">
        <li><a href="#home">Accueil</a></li>
        <li><a href="#projects">Projets</a></li>
        <li><a href="#skills">Compétences</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}