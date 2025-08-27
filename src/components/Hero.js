import React, { useState, useEffect } from "react";
import hero from "../assets/hero.jpeg"; 
import "./Hero.css";
import "./Modal.css";




export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: ""
  });
  const [errors, setErrors] = useState({});

   useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"; // Bloquea scroll del fondo
    } else {
      document.body.style.overflow = "auto";   // Vuelve a la normalidad
    }
  }, [isOpen]);

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Validación del formulario
  const validate = () => {
    let newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es obligatorio.";
    if (!formData.email.trim()) {
      newErrors.email = "El email es obligatorio.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "El email no es válido.";
    }
    if (!formData.asunto.trim()) newErrors.asunto = "El asunto es obligatorio.";
    if (!formData.mensaje.trim()) newErrors.mensaje = "El mensaje es obligatorio.";
    return newErrors;
  };

  // Enviar formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      alert("✅ Mensaje enviado correctamente!");
      setFormData({ nombre: "", email: "", asunto: "", mensaje: "" });
      setIsOpen(false);
    }
  };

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
      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Envíanos un mensaje</h2>
            <form onSubmit={handleSubmit}>
              <label>Nombre</label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Escribe tu nombre"
              />
              {errors.nombre && <p className="error">{errors.nombre}</p>}

              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Escribe tu email"
              />
              {errors.email && <p className="error">{errors.email}</p>}

              <label>Asunto</label>
              <input
                type="text"
                name="asunto"
                value={formData.asunto}
                onChange={handleChange}
                placeholder="Escribe el asunto"
              />
              {errors.asunto && <p className="error">{errors.asunto}</p>}

              <label>Mensaje</label>
              <textarea
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="Escribe tu mensaje"
              />
              {errors.mensaje && <p className="error">{errors.mensaje}</p>}

              <button type="submit" className="submit-btn">Enviar mensaje</button>
            </form>
            <button className="close-btn" onClick={() => setIsOpen(false)}>X</button>
          </div>
        </div>
      )}
    </section>
  );
}
