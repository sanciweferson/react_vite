// Header.jsx
import { useState, useEffect } from "react"
import Navbar from "../navigation/Navbar"

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-30 transition-all duration-300 ${
        scrolled
          ? "bg-cyan-500/90 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <Navbar />
    </header>
  )
}
