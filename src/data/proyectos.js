import webRestaurante from '../assets/images/web-restaurante.webp';
import webTaller from '../assets/images/web-taller.webp';
import webMasajista from '../assets/images/web-masajista.webp';
import bot from '../assets/images/bot.webp';
import apiGuide from '../assets/images/api-guide-express.webp';
import n8nRepo from '../assets/images/n8n-workflows.webp';
import biblioteca from '../assets/images/biblioteca.webp';
import calculadora from '../assets/images/calculadora.webp';
import chango from '../assets/images/chango.webp';

export const proyectos = [
    {
        id: 1,
        title: "Web de Restaurante",
        description: "Plataforma web moderna para restaurante con catálogo digital de menú, integracion con redes sociales, y un diseño responsivo atractivo",
        image: webRestaurante,
        technologies: ["HTML", "CSS", "JavaScript", "React", "Vite", "Vercel", "GitHub"],
        repoLink: "https://github.com/JSoza1/web-restaurante",
        demoLink: "https://valentinoweb.vercel.app/"
    },
    {
        id: 2,
        title: "Web de Taller",
        description: "Sitio web profesional para taller mecánico que exhibe servicios, ubicación y facilita el contacto con clientes potenciales.",
        image: webTaller,
        technologies: ["HTML", "CSS", "JavaScript", "React", "Vite", "Vercel", "GitHub"],
        repoLink: "https://github.com/JSoza1/web-taller",
        demoLink: "https://tallergustavo.vercel.app/"
    },
    {
        id: 3,
        title: "Web de Masajista",
        description: "Portafolio elegante para servicios de bienestar y masajes, diseñado para transmitir calma, profesionalismo y total confianza.",
        image: webMasajista,
        technologies: ["HTML", "CSS", "JavaScript", "React", "Vite", "Vercel", "GitHub"],
        repoLink: "https://github.com/JSoza1/web-relax",
        demoLink: "https://valeriarelax.vercel.app"
    },
    {
        id: 4,
        title: "Bot Buscador de trabajos",
        description: "Bot automatizado desarrollado en Python para buscar y filtrar ofertas laborales en plataformas online de forma eficiente.",
        image: bot,
        technologies: ["Python", "Selenium", "Termux", "GitHub", "Linux"],
        repoLink: "https://github.com/JSoza1/cazador_de_chambas",
        demoLink: ""
    },
    {
        id: 5,
        title: "Guía de APIs (Express)",
        description: "Recurso educativo completo para aprender a construir, asegurar y desplegar APIs RESTful utilizando Node.js y Express.",
        image: apiGuide,
        technologies: ["JavaScript", "Node.js", "Express", "Postman", "PostgreSQL", "REST APIs"],
        repoLink: "https://github.com/JSoza1/api-guide-express",
        demoLink: ""
    },
    {
        id: 6,
        title: "Repositorio de n8n",
        description: "Colección de flujos de trabajo automatizados para n8n, integrando diversos servicios y optimizando procesos empresariales.",
        image: n8nRepo,
        technologies: ["n8n", "GitHub", "Docker", "PostgreSQL", "REST APIs", "JSON"],
        repoLink: "https://github.com/JSoza1/n8n",
        demoLink: ""
    },
    {
        id: 7,
        title: "Sistema de Biblioteca",
        description: "Sistema de gestión bibliotecaria con operaciones CRUD completas para administrar préstamos, devoluciones y catálogo de libros.",
        image: biblioteca,
        technologies: ["Python", "GitHub"],
        repoLink: "https://github.com/JSoza1/sistema-biblioteca-v2",
        demoLink: ""
    },
    {
        id: 8,
        title: "Calculadora JS",
        description: "Calculadora funcional con operaciones basicas y avanzadas, desarrollada con JavaScript.",
        image: calculadora,
        technologies: ["HTML", "CSS", "JavaScript", "GitHub"],
        repoLink: "https://github.com/JSoza1/calculadora",
        demoLink: "https://jsoza1.github.io/calculadora/"
    },
    {
        id: 9,
        title: "E-commerce",
        description: "Plataforma de comercio electrónico con carrito de compras, productos y checkout.",
        image: chango,
        technologies: ["HTML", "CSS", "JavaScript", "GitHub"],
        repoLink: "https://github.com/JSoza1/proyecto-final-ecommerce-jonathan-soza",
        demoLink: "https://jsoza1.github.io/proyecto-final-ecommerce-jonathan-soza/"
    }
]
