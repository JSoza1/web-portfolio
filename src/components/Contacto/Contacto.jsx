import './Contacto.css';
import { useFormSpree } from '../../hooks/useFormSpree';

function Contacto() {

    const { estadoEnvio, manejarEnvio } = useFormSpree(import.meta.env.VITE_FORMSPREE_ENDPOINT);

    return (
        <section id="contacto">
            <h2 className="section-title">Contacto</h2>

            <div className="contacto-container">
                {/* Formulario que ejecuta 'manejarEnvio' */}
                <form
                    className="contacto-form"
                    onSubmit={manejarEnvio}
                >

                    {/* Campo para el Nombre */}
                    <div className="form-group">
                        <label htmlFor="nombre">Nombre</label>
                        <input
                            type="text"
                            id="nombre"
                            name="name"
                            placeholder="Tu nombre"
                            required
                        />
                    </div>

                    {/* Campo para el Email */}
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="tu@email.com"
                            required
                        />
                    </div>

                    {/* Campo para el Mensaje */}
                    <div className="form-group">
                        <label htmlFor="mensaje">Mensaje</label>
                        <textarea
                            id="mensaje"
                            name="message"
                            rows="5"
                            placeholder="Escribe tu mensaje aquí..."
                            required
                        ></textarea>
                    </div>

                    {/* Mensajes de estado */}
                    {estadoEnvio.enviado && <p className="mensaje-exito">¡Gracias! Tu mensaje ha sido enviado.</p>}
                    {estadoEnvio.error && <p className="mensaje-error">{estadoEnvio.error}</p>}

                    {/* Botón de envío */}
                    <button type="submit" className="btn-submit" disabled={estadoEnvio.enviando}>
                        {estadoEnvio.enviando ? 'Enviando...' : 'Enviar Mensaje'}
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Contacto;