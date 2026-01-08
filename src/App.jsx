import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const images = [
    "https://picsum.photos/800/400?1",
    "https://picsum.photos/800/400?2",
    "https://picsum.photos/800/400?3",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="navbar">
        <h1 className="logo">DevPortfolio</h1>
        <nav>
          <a href="#home">Inicio</a>
          <a href="#about">Sobre mí</a>
          <a href="#projects">Proyectos</a>
          <a href="#contact">Contacto</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <h2>
          Hola, soy <span>Programador Web</span>
        </h2>
        <p>
          Desarrollo aplicaciones modernas, limpias y responsivas enfocadas en
          buena experiencia de usuario.
        </p>
        <button>Descargar CV</button>
      </section>

      {/* CAROUSEL */}
      <section className="carousel">
        <img src={images[index]} alt="Proyecto destacado" />
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>Sobre mí</h2>
        <p>
          Soy un desarrollador apasionado por la tecnología, con experiencia en
          React, JavaScript, HTML, CSS y análisis de datos. Me gusta crear
          soluciones eficientes y visualmente atractivas.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section dark">
        <h2>Proyectos</h2>
        <div className="projects">
          <div className="card">
            <h3>Proyecto 1</h3>
            <p>Aplicación web con React y diseño moderno.</p>
          </div>
          <div className="card">
            <h3>Proyecto 2</h3>
            <p>Sistema con manejo de datos y lógica avanzada.</p>
          </div>
          <div className="card">
            <h3>Proyecto 3</h3>
            <p>Landing page totalmente responsive.</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contacto</h2>
        <p>Email: alejandrosincora@gmail.com</p>
        <p>GitHub: github.com/alejandrosincora</p>
        <p>LinkedIn: </p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        © {new Date().getFullYear()} Portafolio Profesional
      </footer>
    </div>
  );
}
