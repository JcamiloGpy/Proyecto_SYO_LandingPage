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
          Somos un equipo de ingenieros biomédicos y desarrolladores comprometidos con la transformación digital del sector salud en Colombia. Desde nuestra experiencia en entornos hospitalarios, diseñamos soluciones tecnológicas que integran a todos los actores del sistema —médicos, pacientes, personal administrativo, técnicos e ingenieros— en un solo ecosistema digital. Desarrollamos un sistema de interoperabilidad hospitalaria centrado en mejorar la eficiencia operativa, la calidad del servicio, el cumplimiento normativo y la experiencia del paciente. Nuestra plataforma automatiza tareas repetitivas, optimiza flujos de trabajo y facilita la toma de decisiones mediante inteligencia artificial, garantizando siempre la seguridad y trazabilidad de la información. Creemos en una salud más conectada, ágil y humana. Nuestro propósito es claro: modernizar la gestión hospitalaria, fortalecer el talento técnico y clínico, y aportar valor real al bienestar de las personas a través de la tecnología.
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
