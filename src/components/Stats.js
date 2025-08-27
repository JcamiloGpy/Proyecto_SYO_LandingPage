import React, { useState, useRef, useEffect } from "react";
import "./Stats.css";
import useCountUp from "./useCountUp";

function Stats() {
  const [visible, setVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect(); // se ejecuta solo 1 vez
        }
      },
      { threshold: 0.5 } // 50% visible
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
  }, []);

  const countHosp = useCountUp(40, 2000, visible);
  const countEmp = useCountUp(50, 2000, visible);
  const countSat = useCountUp(92, 2000, visible);

  return (
    <section className="stats" ref={ref} id="Stats">
      <div className="stat">
        <h2>{countHosp}k</h2>
        <p>Hospitales/centros de salud</p>
      </div>
      <div className="stat">
        <h2>{countEmp}+</h2>
        <p>Empresas afiliadas</p>
      </div>
      <div className="stat">
        <h2>{countSat}%</h2>
        <p>Satisfacción</p>
      </div>
    </section>
  );
}

export default Stats;
