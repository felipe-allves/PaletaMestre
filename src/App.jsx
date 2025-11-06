import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Generator from './pages/Generator'

function App() {
  return (
    <Routes>
      {/* Home com Footer */}
      <Route element={<Layout showFooter={true} />}>
        <Route path="/" element={<Home />} />
      </Route>
      
      {/* Generator sem Footer */}
      <Route element={<Layout showFooter={false} />}>
        <Route path="/generator" element={<Generator />} />
      </Route>
    </Routes>
  )
}

export default App