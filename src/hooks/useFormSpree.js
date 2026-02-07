import { useState } from 'react';

/*
 * Hook personalizado para manejar envíos de formularios a Formspree.
 * 
 * Este hook encapsula toda la lógica necesaria para comunicarse con la API de Formspree,
 * manejando los estados de carga, éxito y error automáticamente.
 * 
 * @param {string} endpoint - URL del endpoint de Formspree (ej: "https://formspree.io/f/tu-id")
 * @returns {object} - Objeto que contiene:
 *   - estadoEnvio: { enviando, enviado, error }
 *   - manejarEnvio: Función para conectar al evento onSubmit del formulario
 */
export const useFormSpree = (endpoint) => {
    // Definimos el estado inicial del formulario
    // enviando: true cuando la petición está en curso (útil para deshabilitar botones)
    // enviado: true cuando se recibió un 200 OK de Formspree (útil para mostrar mensaje de éxito)
    // error: guardará cualquier mensaje de error si algo falla
    const [estadoEnvio, setEstadoEnvio] = useState({
        enviando: false,
        enviado: false,
        error: null
    });

    /**
     * Función que procesa el evento de envío del formulario.
     * Se debe asignar al atributo onSubmit del form: <form onSubmit={manejarEnvio}>
     */
    const manejarEnvio = async (evento) => {
        // 1. Evitamos que el navegador recargue la página (comportamiento por defecto)
        evento.preventDefault();

        // --- RATE LIMITING (Anti-Spam) ---
        const ultimoEnvio = localStorage.getItem('ultimoEnvioPortfolio');
        const ahora = Date.now();
        const TIEMPO_ESPERA = 60000; // 60 segundos

        if (ultimoEnvio && (ahora - parseInt(ultimoEnvio) < TIEMPO_ESPERA)) {
            const segundosRestantes = Math.ceil((TIEMPO_ESPERA - (ahora - parseInt(ultimoEnvio))) / 1000);
            setEstadoEnvio({
                enviando: false,
                enviado: false,
                error: `Por favor espera ${segundosRestantes} segundos antes de enviar otro mensaje.`
            });
            return; // Detenemos la ejecución aquí
        }

        // 2. Actualizamos estado: iniciamos la carga y limpiamos errores previos
        setEstadoEnvio({ enviando: true, enviado: false, error: null });

        // 3. Capturamos todos los datos del formulario automáticamente usando FormData
        // Esto recopila los valores de todos los inputs que tengan el atributo 'name'
        const formData = new FormData(evento.target);

        try {
            // 4. Hacemos la petición POST a Formspree usando fetch (nativo de JS)
            const respuesta = await fetch(endpoint, {
                method: "POST",
                body: formData,
                headers: {
                    'Accept': 'application/json' // Indicamos que esperamos respuesta JSON
                }
            });

            // 5. Verificamos si la respuesta fue exitosa (código HTTP 200-299)
            if (respuesta.ok) {
                setEstadoEnvio({ enviando: false, enviado: true, error: null });
                evento.target.reset(); // Limpia los campos del formulario visualmente
                // Guardamos la hora del envío exitoso
                localStorage.setItem('ultimoEnvioPortfolio', Date.now().toString());
            } else {
                // Si hubo un error (ej: 400 Bad Request, 500 Server Error)
                const data = await respuesta.json();

                // Intentamos extraer el mensaje específico que nos dio el servidor, o uno genérico
                const mensajeError = data.error || "Hubo un error al enviar el mensaje.";
                setEstadoEnvio({ enviando: false, enviado: false, error: mensajeError });
            }
        } catch (error) {
            // 6. Capturamos errores de red (ej: sin internet, DNS fallido)
            setEstadoEnvio({ enviando: false, enviado: false, error: "Error de conexión. Inténtalo más tarde." });
        }
    };

    // Retornamos solo lo que el componente necesita para funcionar
    return {
        estadoEnvio,
        manejarEnvio
    };
};
