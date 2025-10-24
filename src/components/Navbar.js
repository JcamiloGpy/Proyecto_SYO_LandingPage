import React from "react";
import "./Navbar.css";
import logo from "../assets/logo.jpg"; // importa tu imagen
//import logo from "../assets/textoLogo.png"; // importa tu imagen

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo */}
      <img src={logo} alt="Logo" className="logo-img" />

      {/* Links */}
      <ul className="nav-links">
        <li className="active"><a href="#Inicio">Inicio</a></li>
        <li><a href="#nosotros">¿Quiénes Somos?</a></li>
        <li><a href="#oferta">Nuestra Oferta</a></li>
        <li><a href="#Video">Video</a></li>
        <li><a href="#Stats">Indicadores</a></li>
        <li><a href="#Testimonios">Testimonios</a></li>
        <li><a href="#Contacto">Contactanos</a></li>
      </ul>
    </nav>
  );
}
