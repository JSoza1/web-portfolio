import React from 'react';
import './ProjectCard.css';

/**
 * Componente que representa una tarjeta individual de proyecto.
 * 
 * @param {object} props - Propiedades del componente.
 * @param {object} props.proyecto - Objeto con la información del proyecto.
 * @param {boolean} props.isActive - Indica si es la tarjeta actual (para estilos de carrusel móvil).
 * @param {string} props.animationDirection - Dirección de la animación para transiciones.
 */
const ProjectCard = ({ proyecto, isActive, animationDirection }) => {
    // Clase 'active' si es el actual, y 'slide-in-...' para la animación en móvil
    const animClass = isActive ? `active slide-in-${animationDirection}` : '';

    return (
        <div className={`card-proyecto ${animClass}`}>
            {/* Imagen Grande */}
            <div className="img-container">
                <img src={proyecto.image} alt={proyecto.title} />
            </div>

            {/* Información */}
            <div className="info-container">
                <h3>{proyecto.title}</h3>
                <p className="descripcion">{proyecto.description}</p>

                <div className="tecnologias">
                    {proyecto.technologies.map((tech, i) => (
                        <span key={i} className="badge">{tech}</span>
                    ))}
                </div>

                <div className="botones">
                    {/* Botón Demo (solo si existe el link) */}
                    {proyecto.demoLink && proyecto.demoLink !== 'none' && (
                        <a href={proyecto.demoLink} target="_blank" rel="noopener noreferrer" className="btn-ver">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="2" y1="12" x2="22" y2="12"></line>
                                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                            </svg>
                            <span>Demo</span>
                        </a>
                    )}

                    {/* Botón Código (solo si existe el link) */}
                    {proyecto.repoLink && proyecto.repoLink !== 'none' && (
                        <a href={proyecto.repoLink} target="_blank" rel="noopener noreferrer" className="btn-codigo">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                            </svg>
                            <span>Código</span>
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
