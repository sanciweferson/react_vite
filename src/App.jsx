import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Sobre from "./pages/Sobre"
import Contato from "./pages/Contatto"
import Header from "./components/layout/Header"
import Footer from "./components/layout/Footer"

export default function App() {
  return (
    <Router>
      {/* Header fixo */}
      <Header />

      {/* Conteúdo principal */}
      <div
        style={{
          paddingTop: "80px", // altura do header
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <main style={{ flex: 1 ,}}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
        </main>

        {/* Footer premium */}
        <Footer />
      </div>
    </Router>
  )
}
