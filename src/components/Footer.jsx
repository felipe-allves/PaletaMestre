import { LuGithub, LuLinkedin } from 'react-icons/lu'

function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        {/* Texto */}
        <p className="text-gray-600 dark:text-gray-400">
          PaletaMestre de <span className="font-semibold text-gray-900 dark:text-white">Felipe Alves.</span>
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-4">
          <a 
            href="https://github.com/felipe-allves" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <LuGithub size={24} />
          </a>
          <a 
            href="https://www.linkedin.com/in/felipe-allves" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <LuLinkedin size={24} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer