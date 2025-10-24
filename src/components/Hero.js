import React, { useState } from "react";
import hero from "../assets/hero.jpeg"; 
import "./Hero.css";
import Modal from "./Modal"; // 👈 Importamos el modal

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${hero})` }}
      id="Inicio"
    >
      <div className="overlay"></div>
      <div className="hero-content">
        <h1>
          Revoluciona la gestión de tu hospital con SYO <br /> 
        </h1>
        <button className="hero-btn" onClick={() => setIsOpen(true)}>
          Solicitud del software
        </button>
      </div>

      {/* Modal */}
      {isOpen && <Modal closeModal={() => setIsOpen(false)} />}
    </section>
  );
}
