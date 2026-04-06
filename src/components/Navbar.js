import React from "react";
import "./Navbar.css";
import "./Skills";
import"./Home";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Aziz Khalfet</div>
      <ul className="nav-links">
        <li><a href="Home">Accueil</a></li>
        <li><a href="#projects">Projets</a></li>
        <li><a href="Skills">Compétences</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}