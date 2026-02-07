import React, { useState, useEffect, useRef } from 'react';
import "./Spark.css";

const Spark = () => {
  const [listaDeChispas, setListaDeChispas] = useState([]);

  // Refs para controlar el estado y la posición sin causar re-renders innecesarios
  const isPressed = useRef(false);
  const position = useRef({ x: 0, y: 0 });
  const intervalRef = useRef(null);

  // Función auxiliar para generar chispas en la posición actual
  const generarChispas = () => {
    const { x, y } = position.current;

    // Creamos un grupo de 20 "partículas"
    const nuevasChispas = Array.from({ length: 20 }).map(() => ({
      id: Math.random(),
      x,
      y,
      color: Math.random() > 0.5 ? '#76ff1b' : '#00e5ff', // Verde flúor y Celeste flúor
      angulo: Math.random() * Math.PI * 2,
      fuerza: Math.random() * 60 + 40
    }));

    setListaDeChispas((actuales) => [...actuales, ...nuevasChispas]);

    // Limpieza automática
    setTimeout(() => {
      setListaDeChispas((actuales) => actuales.filter((c) => !nuevasChispas.includes(c)));
    }, 600);
  };

  const handleStart = (e) => {
    isPressed.current = true;

    // Obtener posición inicial
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    position.current = { x: clientX, y: clientY };

    // Disparar inmediatamente
    generarChispas();

    // Iniciar intervalo para flujo continuo
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        if (isPressed.current) {
          generarChispas();
        }
      }, 50); // Genera chispas cada 50ms mientras se mantiene presionado
    }
  };

  const handleMove = (e) => {
    if (isPressed.current) {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      position.current = { x: clientX, y: clientY };
    }
  };

  const handleEnd = () => {
    isPressed.current = false;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    // Usamos { capture: true } para detectar el evento ANTES que cualquier otro elemento.
    // Esto asegura que si tocas un botón o haces scroll, la chispa se genere igual.
    const options = { capture: true };

    // Mouse events
    window.addEventListener('mousedown', handleStart, options);
    window.addEventListener('mousemove', handleMove, options);
    window.addEventListener('mouseup', handleEnd, options);

    // Touch events
    window.addEventListener('touchstart', handleStart, options);
    window.addEventListener('touchmove', handleMove, options);
    window.addEventListener('touchend', handleEnd, options);
    // Agregamos touchcancel para cuando el navegador interrumpe el toque (ej: scroll nativo, alertas)
    window.addEventListener('touchcancel', handleEnd, options);

    return () => {
      window.removeEventListener('mousedown', handleStart, options);
      window.removeEventListener('mousemove', handleMove, options);
      window.removeEventListener('mouseup', handleEnd, options);

      window.removeEventListener('touchstart', handleStart, options);
      window.removeEventListener('touchmove', handleMove, options);
      window.removeEventListener('touchend', handleEnd, options);
      window.removeEventListener('touchcancel', handleEnd, options);

      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }}
    >
      {listaDeChispas.map((chispa) => (
        <div
          key={chispa.id}
          className="pixel-chispa"
          style={{
            '--distanciaX': `${Math.cos(chispa.angulo) * chispa.fuerza}px`,
            '--distanciaY': `${Math.sin(chispa.angulo) * chispa.fuerza}px`,
            '--colorElegido': chispa.color,
            left: chispa.x,
            top: chispa.y
          }}
        />
      ))}
    </div>
  );
};

export default Spark;