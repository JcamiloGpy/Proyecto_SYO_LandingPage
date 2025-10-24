// Modal.js
import React, { useState, useEffect, useCallback } from "react";
import ReactDOM from "react-dom";
import "./Modal.css";

export default function Modal({ onClose, closeModal }) {
  // formulario
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    mensaje: "",
  });
  const [error, setError] = useState("");

  // handleClose acepta tanto onClose como closeModal (si el padre pasó cualquiera de los dos)
  const handleClose = useCallback(() => {
    const closer = onClose ?? closeModal;
    if (typeof closer === "function") closer();
  }, [onClose, closeModal]);

  // bloquear scroll y escuchar ESC
  useEffect(() => {
    // bloquear scroll
    const prevOverflow = typeof document !== "undefined" ? document.body.style.overflow : "";
    if (typeof document !== "undefined") document.body.style.overflow = "hidden";

    // ESC para cerrar
    const onKey = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      if (typeof document !== "undefined") document.body.style.overflow = prevOverflow || "";
      window.removeEventListener("keydown", onKey);
    };
  }, [handleClose]);

  const handleChange = (e) => {
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre || !formData.correo || !formData.mensaje) {
      setError("⚠️ Todos los campos son obligatorios");
      return;
    }
    setError("");
    alert("✅ Solicitud enviada correctamente!");
    handleClose();
  };

  const modalJSX = (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={handleClose}>
          ✖
        </button>

        <h2>Formulario de Solicitud</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="nombre"
            placeholder="Tu nombre"
            value={formData.nombre}
            onChange={handleChange}
          />

          <input
            type="email"
            name="correo"
            placeholder="Tu correo"
            value={formData.correo}
            onChange={handleChange}
          />

          <textarea
            name="mensaje"
            placeholder="Escribe tu mensaje"
            rows="4"
            value={formData.mensaje}
            onChange={handleChange}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit" className="submit-btn">
            Enviar Solicitud
          </button>
        </form>
      </div>
    </div>
  );

  // Si estás en SSR o document no existe, evita el portal
  if (typeof document === "undefined") return null;
  return ReactDOM.createPortal(modalJSX, document.body);
}
