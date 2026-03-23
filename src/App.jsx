import { useState, useEffect, createContext, useContext } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Story from './components/Story'
import Dishes from './components/Dishes'
import Experience from './components/Experience'
import Reservations from './components/Reservations'
import Footer from './components/Footer'

export const ThemeCtx = createContext({ dark: true, toggle: () => {} })
export const useTheme = () => useContext(ThemeCtx)

export default function App() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const toggle = () => setDark(d => !d)

  return (
    <ThemeCtx.Provider value={{ dark, toggle }}>
      <div className="bg-cream dark:bg-coal text-coal dark:text-cream transition-colors duration-400">
        <Navbar />
        <Hero />
        <Menu />
        <Story />
        <Dishes />
        <Experience />
        <Reservations />
        <Footer />
      </div>
    </ThemeCtx.Provider>
  )
}
