import { useState } from 'react';

// Hook para manejar el estado de un menú (abierto/cerrado)
export const useMenu = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState);

  const toggle = () => setIsOpen(!isOpen);

  const close = () => setIsOpen(false); 

  return { isOpen, toggle, close };
};