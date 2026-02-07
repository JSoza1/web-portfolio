import { useState } from 'react';

/**
 * Hook personalizado para manejar la lógica de un carrusel.
 * Maneja el índice actual, la dirección de la animación y gestos táctiles (swipe).
 * 
 * @param {number} itemsLength - La cantidad total de elementos en el carrusel.
 * @returns {object} - Retorna el estado y funciones para controlar el carrusel.
 */
export const useCarousel = (itemsLength) => {
    // Estado para el índice del slide actual
    const [currentIndex, setCurrentIndex] = useState(0);

    // Estado para la dirección de la animación ('right' o 'left')
    const [animationDirection, setAnimationDirection] = useState('right');

    // Estados para manejar el touch (swipe)
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);

    // Distancia mínima para considerar un swipe válido
    const minSwipeDistance = 50;

    /**
     * Inicia el registro del toque.
     */
    const onTouchStart = (touchEvent) => {
        setTouchEnd(null); // Reseteamos el final del toque
        setTouchStart(touchEvent.targetTouches[0].clientX);
    };

    /**
     * Actualiza la posición final del toque mientras se mueve el dedo.
     */
    const onTouchMove = (touchEvent) => {
        setTouchEnd(touchEvent.targetTouches[0].clientX);
    };

    /**
     * Avanza al siguiente slide.
     * Si es el último, vuelve al primero (ciclo infinito).
     */
    const nextSlide = () => {
        setAnimationDirection('right');
        setCurrentIndex((prev) => (prev === itemsLength - 1 ? 0 : prev + 1));
    };

    /**
     * Retrocede al slide anterior.
     * Si es el primero, va al último.
     */
    const prevSlide = () => {
        setAnimationDirection('left');
        setCurrentIndex((prev) => (prev === 0 ? itemsLength - 1 : prev - 1));
    };

    /**
     * Finaliza el toque y determina si hubo un swipe válido.
     */
    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;

        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe) {
            nextSlide(); // Swipe izquierda -> Siguiente
        }
        if (isRightSwipe) {
            prevSlide(); // Swipe derecha -> Anterior
        }
    };

    /**
     * Va a un slide específico (para los indicadores/puntos).
     * @param {number} index - El índice del slide objetivo.
     */
    const goToSlide = (index) => {
        // Determina la dirección de animación basada en si el nuevo índice es mayor o menor
        setAnimationDirection(index > currentIndex ? 'right' : 'left');
        setCurrentIndex(index);
    };

    return {
        currentIndex,
        animationDirection,
        nextSlide,
        prevSlide,
        goToSlide,
        // Objeto helper para aplicar fácilmente los eventos al contenedor
        blockTouchEvents: {
            onTouchStart,
            onTouchMove,
            onTouchEnd
        }
    };
};
