import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import logo from "../assets/logo.png"; // 👈 importa tu logo


const Footer = () => {
  return (
    <section className="footer" id="Contacto">
    <footer className="footer">
      <div className="footer-container">
        
        {/* Columna Sobre Nosotros */}
        <div className="footer-section">
          <h3>Contactanos</h3>
          <p>
            Tu software de confianza Syo
          </p>
          <p>📞 +57 300 123 4567</p>
          <p>📞 +57 312 987 6543</p>
          <p>📧 syolife2019@gmail.com</p>
          <img src={logo} alt="Logo SYO" className="footer-logo" /> {/* 👈 logo */}
        </div>

        {/* Columna Enlaces rápidos */}
        <div className="footer-section">
          <h3>Enlaces Rápidos</h3>
          <ul>
            <li className="active"><a href="#Inicio">Inicio</a></li>
        <li><a href="#nosotros">¿Quiénes Somos?</a></li>
        <li><a href="#oferta">Nuestra Oferta</a></li>
        <li><a href="#Video">Video</a></li>
        <li><a href="#Stats">Indicadores</a></li>
        <li><a href="#Testimonios">Testimonios</a></li>
          </ul>
        </div>

        {/* Columna Síguenos */}
        <div className="footer-section">
          <h3>Síguenos</h3>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
          </div>
        </div>

      </div>
      <p className="footer-copy">
  &copy; <span className="year">2025</span> <span className="brand">SYO</span>. Todos los derechos reservados.
</p>
    </footer>
    </section>
  );
};

export default Footer;
