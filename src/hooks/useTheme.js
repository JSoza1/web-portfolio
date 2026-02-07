import { useState, useEffect } from 'react'

export function useTheme() {

  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    // Aplica el tema al <html>
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Función para alternar el tema
  const toggleTheme = () => {
    // Valor previo en prevTheme 
    setTheme(prevTheme => (
      prevTheme === 'dark' ? 'light' : 'dark'
    ))
  }

  return {
    theme,
    toggleTheme
  }
}
