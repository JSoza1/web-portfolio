import React from 'react';
import { proyectos } from '../../data/proyectos';
import { useCarousel } from '../../hooks/useCarousel';
import ProjectCard from '../ProjectCard/ProjectCard';
import './Proyectos.css';

function Proyectos() {
    const {
        currentIndex,
        animationDirection,
        nextSlide,
        prevSlide,
        goToSlide,
        blockTouchEvents
    } = useCarousel(proyectos.length);

    if (!proyectos || proyectos.length === 0) {
        return <p>No hay proyectos disponibles.</p>;
    }

    return (
        <section id="proyectos">
            <h2>Proyectos</h2>

            <div
                className="carousel"
                {...blockTouchEvents}
            >
                {/* Botón Anterior */}
                <button className="nav-btn prev" onClick={prevSlide} aria-label="Proyecto anterior">
                    &#10094;
                </button>

                {proyectos.map((proyecto, index) => (
                    <ProjectCard
                        key={proyecto.id}
                        proyecto={proyecto}
                        isActive={index === currentIndex}
                        animationDirection={animationDirection}
                    />
                ))}

                {/* Botón Siguiente */}
                <button className="nav-btn next" onClick={nextSlide} aria-label="Siguiente proyecto">
                    &#10095;
                </button>
            </div>

            <div className="indicadores">
                {proyectos.map((_, idx) => (
                    <span
                        key={idx}
                        className={`punto ${idx === currentIndex ? 'activo' : ''}`}
                        onClick={() => goToSlide(idx)}
                    ></span>
                ))}
            </div>
        </section>
    );
}

export default Proyectos;