import React, { useState } from "react";
import "./Testimonios.css";

const Testimonios = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (rating === 0 || comment.trim() === "") {
      alert("Por favor, agrega una calificación y un comentario.");
      return;
    }

    alert("✅ ¡Gracias por tu testimonio!");
    setIsOpen(false);
    setRating(0);
    setHover(0);
    setComment("");
  };

  return (
    <div className="testimonio-section" id="Testimonios">
      <h2>Testimonios</h2>
      <div className="testimonio-container">
        <div className="testimonio-card">
          <p>
            "Excelente experiencia, aprendí muchísimo y los docentes son muy
            profesionales."
          </p>
          <span>- Juan Pérez ⭐⭐⭐⭐☆</span>
        </div>

        <div className="testimonio-card">
          <p>
            "Las clases virtuales son muy dinámicas, realmente me sentí
            acompañado en todo el proceso."
          </p>
          <span>- María Rodríguez ⭐⭐⭐⭐⭐</span>
        </div>

        <div className="testimonio-card">
          <p>
            "El soporte técnico es rápido y claro. En menos de una semana todo
            el equipo estaba usando la plataforma sin problemas."
          </p>
          <span>- Ana Gómez ⭐⭐⭐⭐⭐</span>
        </div>
      </div>

      {/* Botón flotante */}
      <button className="add-button" onClick={() => setIsOpen(true)}>+</button>

      {/* Ventana emergente */}
      {isOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Agrega tu comentario</h3>

            {/* Estrellas */}
            <div className="stars">
              {[...Array(5)].map((star, index) => {
                index += 1;
                return (
                  <button
                    type="button"
                    key={index}
                    className={index <= (hover || rating) ? "on" : "off"}
                    onClick={() => setRating(index)}
                    onMouseEnter={() => setHover(index)}
                    onMouseLeave={() => setHover(rating)}
                  >
                    ★
                  </button>
                );
              })}
            </div>

            {/* Campo de comentario */}
            <textarea 
              placeholder="Escribe tu comentario aquí..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>

            <div className="modal-buttons">
              <button className="btn-cancel" onClick={() => setIsOpen(false)}>Cancelar</button>
              <button className="btn-submit" onClick={handleSubmit}>Enviar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Testimonios;
