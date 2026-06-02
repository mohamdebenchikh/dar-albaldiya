import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen">
      <Header />
      <main className="pt-40 md:pt-48 min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
