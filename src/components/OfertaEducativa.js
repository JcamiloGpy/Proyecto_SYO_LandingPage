import React, { useState } from "react";
import "./Oferta.css";
import historiaClinica from "../assets/icon-historias.png";
import gestionCitas from "../assets/icon-citas.png"; 
import gestionEquipos from "../assets/icon-inventario.png"; 
import comunicacionInterna from "../assets/icon-comunicacion.png"; 
import ResporteEstadisticas from "../assets/icon-estadisticas.png"; 
import facturacionPago from "../assets/icon-facturacion.png"; 

function OfertaEducativa() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleTooltip = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const data = [
    {
      img: gestionCitas,
      title: "Gestión de citas",
      desc: "Sistema intuitivo para programar, reprogramar y dar seguimiento a las citas médicas. Reduce los tiempos de espera y optimiza la agenda de los profesionales."
    },
    {
      img: historiaClinica,
      title: "Historias Clínicas",
      desc: "Acceso rápido y seguro a los expedientes médicos de los pacientes. Facilita el seguimiento de tratamientos y la toma de decisiones clínicas."
    },
    {
      img: gestionEquipos,
      title: "Gestión de equipos",
      desc: "Control eficiente de equipos, medicamentos e insumos. Alertas automáticas para reabastecimiento y mantenimiento preventivo."
    },
    {
      img: comunicacionInterna,
      title: "Comunicación Interna",
      desc: "Herramientas de mensajería segura entre el personal médico y administrativo. Mejora la coordinación y reduce errores de comunicación."
    },
    {
      img: ResporteEstadisticas,
      title: "Reportes y Estadísticas",
      desc: "Análisis detallados del funcionamiento del centro médico. Facilita la toma de decisiones basadas en datos reales y actualizados."
    },
    {
      img: facturacionPago,
      title: "Facturación y Pago",
      desc: "Sistema completo para la gestión financiera del centro médico. Integración con seguros médicos y múltiples métodos de pago."
    }
  ];

  return (
    <section className="oferta" id="oferta">
      <h2 className="titulo">Nuestra Oferta</h2>
      <p className="descripcion">
        El software SYO brinda varios servicios para el buestion gestionamiento en el ambito de la salud, presiona cada boton para conocer mas sobre estos.
      </p>

      <div className="grid-contenedor">
        {data.map((item, index) => (
          <div key={index} className="card" onClick={() => toggleTooltip(index)}>
            <img src={item.img} alt={item.title} />
            {item.title}
            {activeIndex === index && (
              <div className="tooltip">
                {item.desc}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default OfertaEducativa;
