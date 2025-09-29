import { StyledLink } from "../components/navigation/styles"


import { NavLink } from "react-router-dom"


export default function NavLinkItem({ link, index, onClick }) {
  return (
    <StyledLink
      as={NavLink} // transforma em NavLink do react-router
      to={link.path} // rota
      onClick={onClick} // fecha menu ao clicar
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {link.icon}
      {link.name}
    </StyledLink>
  )
}
