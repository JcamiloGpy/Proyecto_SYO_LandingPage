import React, { useState } from "react";
import "./ModalNosotros.css";
import innovacion from "../assets/icon-innovacion.jpeg"; // importa tu imagen
import conectividad from "../assets/icon-conectividad.jpg"; 
import transparencia from "../assets/icon-transparencia.jpg"; 
import eficiencia from "../assets/icon-eficiencia.jpg";

const ModalNosotros = ({ onClose }) => {
  const slides = [
    {
      title: "Innovación",
      text: "Integración de inteligencia artificial para optimizar procesos.",
      image: innovacion
    },
    {
      title: "Conectividad",
      text: "Comunicación fluida entre EPS, IPS, pacientes y personal médico.",
      image: conectividad
    },
    {
      title: "Transparencia",
      text: "Procesos auditables, seguros y trazables.",
      image: transparencia
    },
    {
      title: "Eficiencia",
      text: "Automatización inteligente de tareas operativas y administrativas.",
      image: eficiencia
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          ✖
        </button>

        <div className="carousel">
          <button className="arrow left" onClick={prevSlide}>
            ◀
          </button>

          <div className="carousel-slide">
            <img
              src={slides[currentIndex].image}
              alt={slides[currentIndex].title}
              className="slide-image"
            />
            <h2>{slides[currentIndex].title}</h2>
            <p>{slides[currentIndex].text}</p>
          </div>

          <button className="arrow right" onClick={nextSlide}>
            ▶
          </button>
        </div>

        <div className="indicators">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModalNosotros;
