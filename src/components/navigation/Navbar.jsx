import {
  Sun,
  Moon,
  Home,
  Star,
  Image,
  Info,
  Download,
  Mail,
  Facebook,
  Instagram,
} from "lucide-react"
import {
  GlobalStyle,
  Nav,
  Logo,
  NavLinks,
  Hamburger,
  DarkModeButton,
  Backdrop,
} from "./styles.js"
import useTheme from "../../hooks/useTheme.js"
import useMenu from "../../hooks/useMenu.js"
import NavLinkItem from "../../config/navLinks.jsx"

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { open, setOpen, navRef } = useMenu()

  const links = [
    { name: "Home", path: "/", icon: <Home size={20} /> },
    { name: "Features", path: "/features", icon: <Star size={20} /> },
    { name: "Preview", path: "/preview", icon: <Image size={20} /> },
    { name: "Details", path: "/details", icon: <Info size={20} /> },
    { name: "Download", path: "/download", icon: <Download size={20} /> },
    { name: "Contato", path: "/contato", icon: <Mail size={20} /> },
    { name: "Facebook", path: "/facebook", icon: <Facebook size={20} /> },
    { name: "Instagram", path: "/instagram", icon: <Instagram size={20} /> },
  ]

  return (
    <>
      <GlobalStyle />
      <Backdrop open={open} onClick={() => setOpen(false)} />
      <Nav ref={navRef}>
        <Logo>🌐 Leno</Logo>

        <Hamburger
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span
            style={{
              transform: open
                ? "rotate(45deg) translate(5px,5px)"
                : "rotate(0)",
            }}
          />
          <span style={{ opacity: open ? 0 : 1 }} />
          <span
            style={{
              transform: open
                ? "rotate(-45deg) translate(5px,-5px)"
                : "rotate(0)",
            }}
          />
        </Hamburger>

        <NavLinks open={open}>
          {links.map((link, i) => (
            <NavLinkItem
              key={link.name}
              link={link}
              index={i}
              onClick={() => setOpen(false)}
            />
          ))}

          <DarkModeButton aria-label="Alternar tema" onClick={toggleTheme}>
            {theme === "dark" ? <Sun size={22} /> : <Moon size={22} />}
          </DarkModeButton>
        </NavLinks>
      </Nav>
    </>
  )
}
