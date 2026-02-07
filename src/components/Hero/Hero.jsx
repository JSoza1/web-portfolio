import "./Hero.css";
import heroImg from "../../assets/images/foto.webp";

function Hero() {

    return (
        <section id="home">
            <div className="hero">
                <div className="hero__presentation">
                    <div className="hero__image-container">
                        <img src={heroImg} alt="img" />
                    </div>
                    <div className="hero__title">
                        <span>Hola soy Jonathan</span>
                        <br />
                        <span className="hero__subtitle">Desarrollador Full Stack</span>

                        <div className="hero__buttons">
                            <a href="/SozaCV.pdf" download="SozaCV.pdf" target="_blank" rel="noopener noreferrer" className="hero__btn primary icon" aria-label="Descargar CV">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                    <polyline points="14 2 14 8 20 8"></polyline>
                                    <line x1="16" y1="13" x2="8" y2="13"></line>
                                    <line x1="16" y1="17" x2="8" y2="17"></line>
                                    <polyline points="10 9 9 9 8 9"></polyline>
                                </svg>
                            </a>

                            <a href="https://github.com/JSoza1" target="_blank" rel="noopener noreferrer" className="hero__btn secondary icon" aria-label="GitHub">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                                </svg>
                            </a>

                            <a href="https://www.linkedin.com/in/jonathan-soza/" target="_blank" rel="noopener noreferrer" className="hero__btn secondary icon" aria-label="LinkedIn">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                    <rect x="2" y="9" width="4" height="12"></rect>
                                    <circle cx="4" cy="4" r="2"></circle>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="hero__text">
                    <p>Con 3 años de experiencia, desarrollo soluciones integrales mientras curso la Tecnicatura en Programación en la UTN, aplicando tecnologías modernas y buenas prácticas para ofrecer proyectos escalables y bien documentados.</p>
                </div>
            </div>
        </section>
    );
}

export default Hero;