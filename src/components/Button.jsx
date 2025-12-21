import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark flex flex-col">
      <Header />
      
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">
            Componentes criados! 🎉
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-4">
            Header e Footer funcionando
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App