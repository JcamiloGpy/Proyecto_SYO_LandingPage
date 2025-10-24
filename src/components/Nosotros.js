import React, { useState } from "react";
import "./Nosotros.css";
import nosotrosIcon from "../assets/nosotrosImg.png";
import ModalNosotros from "./ModalNosotros"; // importamos el nuevo componente

const Nosotros = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="nosotros" id="nosotros">
      <div className="nosotros-image">
        <img src={nosotrosIcon} alt="nosotrosIcon" className="nosotrosIcon-img" />
      </div>

      <div className="nosotros-text">
        <h3>¿Quiénes somos?</h3>
        <h2>
          Sobre <span>Nosotros</span>
        </h2>
        <p>
          Somos un equipo de ingenieros biomédicos y desarrolladores que impulsa la transformación digital del sector salud en Colombia. Diseñamos una plataforma de interoperabilidad hospitalaria que conecta todos los entes de la salud un solo ecosistema digital. Nuestras soluciones optimizan flujos de trabajo, automatizan tareas y apoyan la toma de decisiones con inteligencia artificial, garantizando seguridad, trazabilidad y mejor experiencia para el paciente. Nuestro propósito es modernizar la gestión hospitalaria, fortalecer el talento clínico y aportar valor real al bienestar de las personas.
        </p>
        <button className="btn" onClick={() => setIsOpen(true)}>
          Conoce más
        </button>
      </div>

      {/* Renderiza el modal solo si está abierto */}
      {isOpen && <ModalNosotros onClose={() => setIsOpen(false)} />}
    </section>
  );
};

export default Nosotros;
