import { useState, useRef, useEffect } from 'react'
import { HiOutlineChevronDown } from 'react-icons/hi2'
import { HARMONY_TYPES } from '../utils/colorHarmony'

const HARMONY_LABELS = {
  [HARMONY_TYPES.RANDOM]: 'Aleatória',
  [HARMONY_TYPES.MONOCHROMATIC]: 'Monocromática',
  [HARMONY_TYPES.ANALOGOUS]: 'Análoga',
  [HARMONY_TYPES.COMPLEMENTARY]: 'Complementar',
  [HARMONY_TYPES.TRIADIC]: 'Tríade',
  [HARMONY_TYPES.TETRADIC]: 'Quadrada',
}

function HarmonyDropdown({ selectedHarmony, onSelectHarmony }) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300 transition-colors"
      >
        <span>Harmonia: {HARMONY_LABELS[selectedHarmony]}</span>
        <HiOutlineChevronDown 
          size={16} 
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl py-2 min-w-[200px] z-50">
          {Object.entries(HARMONY_TYPES).map(([key, value]) => (
            <button
              key={value}
              onClick={() => {
                onSelectHarmony(value)
                setIsOpen(false)
              }}
              className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                selectedHarmony === value
                  ? 'text-brand-blue font-semibold'
                  : 'text-gray-700 dark:text-gray-300'
              }`}
            >
              {HARMONY_LABELS[value]}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default HarmonyDropdown