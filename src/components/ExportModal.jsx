import { useState } from 'react'

import toast from 'react-hot-toast'

import { FaCheckCircle } from 'react-icons/fa'
import { IoClose } from 'react-icons/io5'
import { FiCopy, FiCheck } from 'react-icons/fi'

const EXPORT_FORMATS = {
  CSS: 'css',
  TAILWIND: 'tailwind',
  JSON: 'json'
}

function ExportModal({ isOpen, onClose, colors }) {
  const [selectedFormat, setSelectedFormat] = useState(EXPORT_FORMATS.CSS)
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const generateCSSExport = () => {
    return `:root {
${colors.map((color, index) => `  --color-${index + 1}: ${color.hex};`).join('\n')}
}`
  }

  const generateTailwindExport = () => {
    return `module.exports = {
  theme: {
    extend: {
      colors: {
        palette: {
${colors.map((color, index) => `          ${index + 1}: '${color.hex}',`).join('\n')}
        }
      }
    }
  }
}`
  }

  const generateJSONExport = () => {
    return JSON.stringify(colors.map(c => c.hex), null, 2)
  }

  const getExportCode = () => {
    switch (selectedFormat) {
      case EXPORT_FORMATS.CSS:
        return generateCSSExport()
      case EXPORT_FORMATS.TAILWIND:
        return generateTailwindExport()
      case EXPORT_FORMATS.JSON:
        return generateJSONExport()
      default:
        return ''
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getExportCode())
      setCopied(true)
      toast.success('Código copiado!', {
        icon: <FaCheckCircle size={20} />
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error('Erro ao copiar')
    }
  }

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-gray-900 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Exportar Paleta
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
            aria-label="Fechar modal"
          >
            <IoClose size={24} />
          </button>
        </div>

        {/* Preview das cores */}
        <div className="flex h-20 border-b border-gray-200 dark:border-gray-700">
          {colors.map((color, index) => (
            <div
              key={index}
              className="flex-1"
              style={{ backgroundColor: color.hex }}
              title={color.hex}
            />
          ))}
        </div>

        {/* Tabs de formatos */}
        <div className="flex gap-2 p-6 border-b border-gray-200 dark:border-gray-700">
          {Object.entries(EXPORT_FORMATS).map(([label, value]) => (
            <button
              key={value}
              onClick={() => setSelectedFormat(value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedFormat === value
                  ? 'bg-brand-blue text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Código */}
        <div className="p-6">
          <div className="relative">
            <pre className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm text-gray-800 dark:text-gray-200 font-mono max-h-64">
              {getExportCode()}
            </pre>
            
            {/* Botão copiar */}
            <button
              onClick={handleCopy}
              className="absolute top-4 right-4 p-2 bg-white dark:bg-gray-900 rounded-lg shadow-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Copiar código"
            >
              {copied ? (
                <FiCheck size={20} className="text-green-500" />
              ) : (
                <FiCopy size={20} className="text-gray-600 dark:text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Fechar
          </button>
          <button
            onClick={handleCopy}
            className="px-6 py-2 rounded-lg bg-brand-blue text-white hover:bg-blue-600 transition-colors"
          >
            Copiar Código
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExportModal