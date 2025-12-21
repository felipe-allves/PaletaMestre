import { Link } from 'react-router-dom'

import { FaPalette, FaImage } from "react-icons/fa";
import { LuSun, LuMoon, LuMenu, LuX } from 'react-icons/lu'
import { HiOutlineChevronDown } from 'react-icons/hi2'

import ToolsDropdown from './ToolsDropdown'
import { useTheme } from '../contexts/ThemeContext'
import { useState } from 'react'

function Header() {
  const { isDarkMode, toggleTheme } = useTheme()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isToolsOpen, setIsToolsOpen] = useState(false)

  return (
    <header className="w-full bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link 
            to="/" 
            className="text-2xl font-bold text-gray-900 dark:text-white"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Paleta<span className="text-brand-blue">Mestre</span>
          </Link>

          {/* Menu Desktop */}
          <div className="hidden lg:flex items-center gap-6">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300 transition-colors"
            >
              {isDarkMode ? <LuSun size={20} /> : <LuMoon size={20} />}
            </button>

            {/* Dropdown de Ferramentas */}
            <ToolsDropdown />

            <button className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors hidden">
              Sign in
            </button>
            <button className="bg-brand-blue text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors hidden">
              Sign up
            </button>
          </div>

          {/* Botão Hambúrguer */}
          <button
            onClick={() => {
              setIsMobileMenuOpen(!isMobileMenuOpen)
              setIsToolsOpen(false)
            }}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300"
          >
            {isMobileMenuOpen ? <LuX size={24} /> : <LuMenu size={24} />}
          </button>
        </div>

        {/* Menu Mobile */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t border-gray-200 dark:border-gray-800 space-y-3">
            
            {/* Alternar Tema */}
            <button 
              onClick={() => {
                toggleTheme()
                setIsMobileMenuOpen(false)
              }}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300"
            >
              <span>Modo {isDarkMode ? 'Claro' : 'Escuro'}</span>
              {isDarkMode ? <LuSun size={20} /> : <LuMoon size={20} />}
            </button>

            {/* Dropdown de Ferramentas (Mobile) */}
            <div className="px-4">
              <button
                onClick={() => setIsToolsOpen(!isToolsOpen)}
                className="w-full flex items-center justify-between py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300"
              >
                <span className="flex items-center gap-2">
                  <HiOutlineChevronDown
                    className={`transition-transform ${isToolsOpen ? 'rotate-180' : ''}`}
                  />
                  Ferramentas
                </span>
              </button>

              {isToolsOpen && (
                <div className="mt-2 space-y-2 pl-6 transition-all duration-200 ease-in-out">
                  <Link
                    to="/generator"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300"
                  >
                    <FaPalette size={18} />
                    <span>Gerador de Paletas</span>
                  </Link>

                  <button
                    disabled
                    className="flex items-center justify-between gap-3 py-2 rounded-lg text-gray-400 dark:text-gray-600 cursor-not-allowed"
                  >
                    <div className="flex items-center gap-3">
                      <FaImage size={18} className="opacity-50" />
                      <span>Extrair de Imagem</span>
                    </div>
                    <span className="text-xs">Em breve</span>
                  </button>
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 dark:border-gray-800"></div>

            {/* Botões de autenticação */}
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300 hidden"
            >
              Sign in
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full bg-brand-blue text-white px-4 py-3 rounded-lg hover:bg-blue-600 transition-colors hidden"
            >
              Sign up
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header