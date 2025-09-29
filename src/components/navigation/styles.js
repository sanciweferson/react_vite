import styled, { createGlobalStyle, keyframes } from "styled-components"

// ---- Global Styles ----
export const GlobalStyle = createGlobalStyle`
  :root {
    --bg: #ffffff;
    --text: #1a1a1a;
    --primary: #08c0dd;
    --hover: #0dd0f0;
    --active: #056e85;
    --backdrop: rgba(0,0,0,0.4);
  }

  :root[data-theme='dark'] {
    --bg: #121212;
    --text: #f0f0f0;
    --primary: #08c0dd;
    --hover: #0dd0f0;
    --active: #00a5c0;
    --backdrop: rgba(0,0,0,0.6);
  }

  body {
    background-color: var(--bg);
    color: var(--text);
    font-family: 'Inter', sans-serif;
    margin: 0;
    padding: 0;
    transition: background-color 0.4s ease, color 0.4s ease;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    background: none;
    border: none;
    cursor: pointer;
    color: var(--text);
    font: inherit;
  }
`

// ---- Animations ----
const slideFadeIn = keyframes`
  from { transform: translateX(-120%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`

const slideFadeOut = keyframes`
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(-120%); opacity: 0; }
`

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-5px);}
  to { opacity: 1; transform: translateY(0);}
`

// ---- Styled Components ----
export const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  max-width: 1200px;
  z-index: 200;
  /* justify-content:center; */
  margin: 0 auto;
`

export const Logo = styled.div`
  font-size: 1.6rem;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

export const Backdrop = styled.div`
  display: ${({ open }) => (open ? "block" : "none")};
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--backdrop);
  z-index: 150;
  transition: opacity 0.3s;
`

export const NavLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    position: fixed;
    top: 0;
    left: 0;
    width: 260px;
    height: 100vh;
    padding: 3rem 1rem;
    background-color: var(--bg);
    box-shadow: 2px 0 15px rgba(0, 0, 0, 0.4);
    border-radius: 0 12px 12px 0;
    transform: translateX(${({ open }) => (open ? "0" : "-120%")});
    animation: ${({ open }) => (open ? slideFadeIn : slideFadeOut)} 0.4s
      forwards;
    gap: 0.8rem;
  }
`

export const StyledLink = styled.a`
  font-weight: 500;
  font-size: 1rem;
  color: var(--primary);
  padding: 0.5rem 0.5rem;
  transition: color 0.3s, transform 0.3s;
  display: flex;
  align-items: center;

  svg {
    display: none;
  }

  &.active {
    color: var(--active);
    border-bottom: 2px solid var(--active);
  }

  &:hover {
    color: var(--hover);
    transform: translateY(-2px);
  }

  animation: ${fadeIn} 0.3s forwards;

  @media (max-width: 768px) {
    justify-content: flex-start;
    gap: 0.75rem;

    svg {
      display: inline;
    }

    &.active {
      border-bottom: 1px solid var(--active);
    }
  }
`

export const Hamburger = styled.button`
  display: none;
  cursor: pointer;
  flex-direction: column;
  gap: 5px;
  z-index: 250;

  span {
    height: 3px;
    width: 28px;
    background-color: var(--text);
    border-radius: 3px;
    transition: all 0.3s ease;
  }

  @media (max-width: 768px) {
    display: flex;
  }
`

export const DarkModeButton = styled.button`
  @media (max-width: 768px) {
    position: absolute;
    right: 0;
    padding: 0 1rem;
  }
`
