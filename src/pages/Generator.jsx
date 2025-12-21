import { useState, useEffect } from 'react'

import toast from 'react-hot-toast'
import { generateHarmony, HARMONY_TYPES } from '../utils/colorHarmony'
import HarmonyDropdown from '../components/HarmonyDropdown'
import ExportModal from '../components/ExportModal'

import { FaLock, FaUnlock, FaCheckCircle } from 'react-icons/fa'
import { PiExportBold } from 'react-icons/pi'
import { AiOutlineHeart } from 'react-icons/ai'
import { FiCopy } from 'react-icons/fi'
import { MdCancel } from "react-icons/md";
import { HiOutlineArrowLeft, HiOutlineArrowRight } from 'react-icons/hi2'

// Constantes
const HEX_CHARACTERS = '0123456789ABCDEF'
const HEX_COLOR_LENGTH = 6
const LUMINANCE_THRESHOLD = 0.5
const SPACE_KEY = 'Space'

// Tipos de cores de texto
const TEXT_COLORS = {
  LIGHT: '#FFFFFF',
  DARK: '#000000'
}

function Generator() {
  const [colors, setColors] = useState([
    { hex: '#91f9e5', locked: false },
    { hex: '#76f7bf', locked: false },
    { hex: '#5fdd9d', locked: false },
    { hex: '#499167', locked: false },
    { hex: '#3f4531', locked: false },
  ])

  const [selectedHarmony, setSelectedHarmony] = useState(HARMONY_TYPES.RANDOM)

  // Histórico de paletas
  const [history, setHistory] = useState([[...colors]])
  const [historyIndex, setHistoryIndex] = useState(0)

  const [isExportModalOpen, setIsExportModalOpen] = useState(false)

  // Salva no histórico quando as cores mudarem
  const saveToHistory = (newColors) => {
    // Remove todo histórico após o índice atual
    const newHistory = history.slice(0, historyIndex + 1)
    // Adiciona a nova paleta
    newHistory.push([...newColors])
    // Limita o histórico a 50 itens
    if (newHistory.length > 50) {
      newHistory.shift()
    } else {
      setHistoryIndex(historyIndex + 1)
    }
    setHistory(newHistory)
  }

  const canGoBack = historyIndex > 0
  const canGoForward = historyIndex < history.length - 1

  const goBack = () => {
    if (canGoBack) {
      const newIndex = historyIndex - 1
      setHistoryIndex(newIndex)
      setColors(history[newIndex])
    }
  }

  const goForward = () => {
    if (canGoForward) {
      const newIndex = historyIndex + 1
      setHistoryIndex(newIndex)
      setColors(history[newIndex])
    }
  }

  const generateRandomHexColor = () => {
    let hex = '#'
    
    for (let i = 0; i < HEX_COLOR_LENGTH; i++) {
      const randomIndex = Math.floor(Math.random() * HEX_CHARACTERS.length)
      hex += HEX_CHARACTERS[randomIndex]
    }
    
    return hex
  }

  const calculateLuminance = (hexColor) => {
    const hex = hexColor.replace('#', '')
    const red = parseInt(hex.substring(0, 2), 16)
    const green = parseInt(hex.substring(2, 4), 16)
    const blue = parseInt(hex.substring(4, 6), 16)
    
    return (0.299 * red + 0.587 * green + 0.114 * blue) / 255
  }

  const getContrastTextColor = (backgroundColor) => {
    const luminance = calculateLuminance(backgroundColor)
    return luminance > LUMINANCE_THRESHOLD ? TEXT_COLORS.DARK : TEXT_COLORS.LIGHT
  }

  const generateNewPalette = () => {
    let newColors
    
    if (selectedHarmony === HARMONY_TYPES.RANDOM) {
      newColors = colors.map(color => 
        color.locked 
          ? color 
          : { ...color, hex: generateRandomHexColor() }
      )
    } else {
      // Gera baseado na primeira cor não trancada
      const baseColor = colors.find(c => !c.locked)?.hex || generateRandomHexColor()
      const harmonyColors = generateHarmony(baseColor, selectedHarmony, 5)
      
      newColors = colors.map((color, index) => 
        color.locked 
          ? color 
          : { ...color, hex: harmonyColors[index] }
      )
    }
    
    setColors(newColors)
    saveToHistory(newColors)
  }

  const toggleColorLock = (colorIndex) => {
    const newColors = colors.map((color, index) => 
      index === colorIndex 
        ? { ...color, locked: !color.locked }
        : color
    )
    setColors(newColors)
    saveToHistory(newColors)
  }

  const TOAST_CONFIG = {
    success: {
      icon: <FaCheckCircle size={20} />,
    },
    error: {
      icon: <MdCancel size={20} />,
    }
  }
  
  const copyColorToClipboard = async (hexColor) => {
    try {
      await navigator.clipboard.writeText(hexColor)
      toast.success('Copiado com sucesso!', TOAST_CONFIG.success)
    } catch (error) {
      toast.error('Erro ao copiar', TOAST_CONFIG.error)
      console.error('Erro ao copiar cor:', error)
    }
  }

  useEffect(() => {
    const handleSpacePress = (event) => {
      if (event.code === SPACE_KEY) {
        event.preventDefault()
        generateNewPalette()
      }
    }

    window.addEventListener('keydown', handleSpacePress)
    
    return () => {
      window.removeEventListener('keydown', handleSpacePress)
    }
  }, [colors])

  return (
    <>
      <ControlBar 
        onExport={() => setIsExportModalOpen(true)}
        onGoBack={goBack}
        onGoForward={goForward}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        selectedHarmony={selectedHarmony}
        onSelectHarmony={setSelectedHarmony}
      />

      <ColorColumnsGrid 
        colors={colors}
        onToggleLock={toggleColorLock}
        onCopyColor={copyColorToClipboard}
        getTextColor={getContrastTextColor}
      />
      
      {/* Barra inferior mobile */}
      <MobileBottomBar 
        onGenerate={generateNewPalette}
        onGoBack={goBack}
        onGoForward={goForward}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onExport={() => setIsExportModalOpen(true)}
      />
      
      <ExportModal 
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        colors={colors}
      />
    </>
  )
}

function ControlBar({ onExport, onGoBack, onGoForward, canGoBack, canGoForward, selectedHarmony, onSelectHarmony }) {
  return (
    <div className="bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 py-3 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between">
          <InstructionText />
          <ActionButtons 
            onExport={onExport}
            onGoBack={onGoBack}
            onGoForward={onGoForward}
            canGoBack={canGoBack}
            canGoForward={canGoForward}
            selectedHarmony={selectedHarmony}
            onSelectHarmony={onSelectHarmony}
          />
        </div>

      </div>
    </div>
  )
}

function InstructionText() {
  return (
    <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
      Pressione a <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">barra de espaço</kbd> para gerar paletas de cores!
    </p>
  )
}

function ActionButtons({ onExport, onGoBack, onGoForward, canGoBack, canGoForward, selectedHarmony, onSelectHarmony }) {
  return (
    <div className="flex items-center gap-4">
      <HistoryButtons 
        onGoBack={onGoBack}
        onGoForward={onGoForward}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
      />
      <HarmonyDropdown 
        selectedHarmony={selectedHarmony}
        onSelectHarmony={onSelectHarmony}
      />
      <ExportButton onClick={onExport} />
      <SaveButton />
    </div>
  )
}

function HistoryButtons({ onGoBack, onGoForward, canGoBack, canGoForward }) {
  return (
    <div className="flex gap-2">
      <button 
        onClick={onGoBack}
        disabled={!canGoBack}
        className={`p-2 rounded transition-colors ${
          canGoBack
            ? 'hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400'
            : 'text-gray-300 dark:text-gray-700 cursor-not-allowed'
        }`}
        aria-label="Voltar"
      >
        <HiOutlineArrowLeft size={20} />
      </button>
      <button 
        onClick={onGoForward}
        disabled={!canGoForward}
        className={`p-2 rounded transition-colors ${
          canGoForward
            ? 'hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400'
            : 'text-gray-300 dark:text-gray-700 cursor-not-allowed'
        }`}
        aria-label="Avançar"
      >
        <HiOutlineArrowRight size={20} />
      </button>
    </div>
  )
} 

function ExportButton({ onClick }) {
  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-black dark:text-gray-300"
    >
      <PiExportBold size={20} />
      Exportar
    </button>
  )
}

function SaveButton() {
  const handleSaveClick = () => {
    toast.error('Indisponível no momento', {
      icon: <MdCancel/>,
      style: {
        background: '#EF4444',
        color: '#000',
      },
    })
  }

  return (
    <button 
      onClick={handleSaveClick}
      className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-black hover:text-red-700 dark:text-gray-300"
    >
      <AiOutlineHeart size={20} />
      Salvar
    </button>
  )
}

function MobileBottomBar({ onGenerate, onGoBack, onGoForward, canGoBack, canGoForward, onExport }) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 px-4 py-3 z-50">
      <div className="flex items-center justify-between gap-2">
        {/* Botão Gerar */}
        <button
          onClick={onGenerate}
          className="px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300 text-sm font-medium transition-colors"
        >
          Gerar
        </button>

        {/* Histórico */}
        <div className="flex gap-2">
          <button 
            onClick={onGoBack}
            disabled={!canGoBack}
            className={`p-2 rounded transition-colors ${
              canGoBack
                ? 'hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400'
                : 'text-gray-300 dark:text-gray-700 cursor-not-allowed'
            }`}
            aria-label="Voltar"
          >
            <HiOutlineArrowLeft size={20} />
          </button>
          <button 
            onClick={onGoForward}
            disabled={!canGoForward}
            className={`p-2 rounded transition-colors ${
              canGoForward
                ? 'hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400'
                : 'text-gray-300 dark:text-gray-700 cursor-not-allowed'
            }`}
            aria-label="Avançar"
          >
            <HiOutlineArrowRight size={20} />
          </button>
        </div>

        {/* Exportar e Salvar */}
        <div className="flex gap-2">
          <button 
            onClick={onExport}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400 transition-colors"
            aria-label="Exportar"
          >
            <PiExportBold size={20} />
          </button>
          
          <button 
            onClick={() => {
              toast.error('Indisponível no momento', {
                icon: <MdCancel/>,
                style: {
                  background: '#EF4444',
                  color: '#000',
                },
              })
            }}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-600 hover:text-red-700 dark:text-gray-400 transition-colors"
            aria-label="Salvar"
          >
            <AiOutlineHeart size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}

function ColorColumnsGrid({ colors, onToggleLock, onCopyColor, getTextColor }) {
  return (
    <div className="flex-1 flex md:flex-row flex-col pb-20 md:pb-0">
      {colors.map((color, index) => (
        <ColorColumn
          key={index}
          color={color}
          onToggleLock={() => onToggleLock(index)}
          onCopyColor={() => onCopyColor(color.hex)}
          textColor={getTextColor(color.hex)}
        />
      ))}
    </div>
  )
}

function ColorColumn({ color, onToggleLock, onCopyColor, textColor }) {
  return (
    <div 
      className="flex-1 min-h-[140px] md:min-h-0 flex md:flex-col flex-row items-center justify-between p-4 md:p-8"
      style={{ backgroundColor: color.hex }}
    >
      <LockButton 
        isLocked={color.locked} 
        onClick={onToggleLock}
        iconColor={textColor}
      />
      
      <ColorInfo 
        hexCode={color.hex}
        onCopy={onCopyColor}
        textColor={textColor}
      />
      
      <div className="hidden md:block" />
    </div>
  )
}

function LockButton({ isLocked, onClick, iconColor }) {
  const LockIcon = isLocked ? FaLock : FaUnlock
  
  return (
    <button 
      className="p-2 md:p-3 rounded-lg bg-black/10 hover:bg-black/20 transition-colors"
      onClick={onClick}
      aria-label={isLocked ? 'Destrancar cor' : 'Trancar cor'}
    >
      <LockIcon size={20} style={{ color: iconColor }} />
    </button>
  )
}

function ColorInfo({ hexCode, onCopy, textColor }) {
  return (
    <div className="text-center flex md:flex-col items-center gap-3 md:gap-0">
      <p 
        className="text-lg md:text-2xl font-bold md:mb-4" 
        style={{ color: textColor }}
      >
        {hexCode}
      </p>
      
      <CopyButton onClick={onCopy} iconColor={textColor} />
    </div>
  )
}

function CopyButton({ onClick, iconColor }) {
  return (
    <button 
      className="p-2 md:p-3 rounded-lg bg-black/10 hover:bg-black/20 transition-colors"
      onClick={onClick}
      aria-label="Copiar código da cor"
    >
      <FiCopy size={18} style={{ color: iconColor }} />
    </button>
  )
}

export default Generator