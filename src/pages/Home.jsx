import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Texto */}
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
              Crie <span className="text-brand-blue">paletas</span><br />
              de <span className="text-brand-blue">cores</span> perfeitas<br />
              em <span className="text-brand-blue">segundos</span>
            </h1>
            
            <p className="text-gray-600 dark:text-gray-400 text-lg mt-6">
              Crie combinações harmoniosas e exporte para seus projetos em segundos
            </p>

            <Link 
              to="/generator"
              className="inline-block bg-brand-blue text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-600 transition-colors mt-8"
            >
              Gerar paletas agora
            </Link>
          </div>

          {/* Preview da paleta */}
          <div className="flex justify-center lg:justify-end">
            <div className="border-4 border-purple-700 rounded-lg overflow-hidden shadow-2xl w-full max-w-md">
              <div className="flex h-64">
                <div className="flex-1 h-full bg-[#FFC0E5]"></div>
                <div className="flex-1 h-full bg-[#FF8DC7]"></div>
                <div className="flex-1 h-full bg-[#FF5AA8]"></div>
                <div className="flex-1 h-full bg-[#E91E8C]"></div>
                <div className="flex-1 h-full bg-[#7B2C7F]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home