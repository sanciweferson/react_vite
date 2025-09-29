// src/components/layout/Footer.jsx
import { FaFacebook, FaInstagram, FaGithub } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo e descrição */}
        <div className="flex flex-col items-center md:items-start">
          <div className="text-2xl font-bold flex items-center gap-2">
            🌐 Leno
          </div>
          <p className="text-sm mt-1 text-center md:text-left">
            Construindo interfaces modernas com React + Tailwind CSS.
          </p>
        </div>

        {/* Links sociais */}
        <div className="flex gap-4 text-xl">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-colors"
          >
            <FaFacebook />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition-colors"
          >
            <FaInstagram />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-600 dark:hover:text-white transition-colors"
          >
            <FaGithub />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-sm text-center md:text-right">
          &copy; {new Date().getFullYear()} Leno. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
