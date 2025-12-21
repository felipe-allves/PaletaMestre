import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

const THEME_KEY = 'paletamestre-theme'
const THEMES = {
  LIGHT: 'light',
  DARK: 'dark'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // Tenta pegar do localStorage
    const savedTheme = localStorage.getItem(THEME_KEY)
    return savedTheme || THEMES.LIGHT
  })

  useEffect(() => {
    const root = window.document.documentElement
    
    // Remove a classe anterior
    root.classList.remove(THEMES.LIGHT, THEMES.DARK)
    
    // Adiciona a classe do tema atual
    root.classList.add(theme)
    
    // Salva no localStorage
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(currentTheme => 
      currentTheme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT
    )
  }

  const isDarkMode = theme === THEMES.DARK

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDarkMode }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider')
  }
  
  return context
}