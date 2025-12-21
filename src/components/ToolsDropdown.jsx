import { useState, useRef, useEffect } from 'react'
import { HiOutlineChevronDown } from 'react-icons/hi2'
import { FaPalette, FaImage } from 'react-icons/fa'
import { useNavigate, useLocation } from 'react-router-dom'

function ToolsDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const tools = [
    {
      id: 'generator',
      name: 'Gerador de Paletas',
      icon: <FaPalette size={18} />,
      path: '/generator',
      available: true
    },
    {
      id: 'image-extractor',
      name: 'Extrair de Imagem',
      icon: <FaImage size={18} />,
      path: '/extractor',
      available: false
    }
  ]

  const handleToolClick = (tool) => {
    if (tool.available) {
      navigate(tool.path)
      setIsOpen(false)
    }
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300 transition-colors"
      >
        <span>Ferramentas</span>
        <HiOutlineChevronDown 
          size={16} 
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl py-2 min-w-[220px] z-50">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => handleToolClick(tool)}
              disabled={!tool.available}
              className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                tool.available
                  ? location.pathname === tool.path
                    ? 'bg-gray-100 dark:bg-gray-800 text-brand-blue'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                  : 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
              }`}
            >
              <span className={tool.available ? '' : 'opacity-50'}>
                {tool.icon}
              </span>
              <div className="flex-1 text-left">
                <span className="block text-sm font-medium">
                  {tool.name}
                </span>
                {!tool.available && (
                  <span className="text-xs text-gray-400">Em breve</span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ToolsDropdown