import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import OfertaEducativa from "./components/OfertaEducativa";
import "./index.css";
import Stats from "./components/Stats";
import Nosotros from "./components/Nosotros";
import Video from "./components/Video";
import Testimonio from "./components/Testimonios";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    // 🔹 Siempre que cargue/refresque, volver arriba
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(
      "section, div, h1, h2, h3, p, img, button"
    );

    elements.forEach((el) => el.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <Nosotros />
      <OfertaEducativa />
      <Stats />
      <Video />
      <Testimonio />
      <Footer />
    </div>
  );
}

export default App;
