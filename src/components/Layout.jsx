import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function Layout({ showFooter = true }) {
  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark flex flex-col">
      <Header />
      <Outlet />
      {showFooter && <Footer />}
    </div>
  )
}

export default Layout