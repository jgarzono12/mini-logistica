import { Outlet } from 'react-router'
import './MainLayout.css'

export default function MainLayout() {
  return (
    <div className="layout">
      <header className="layout__header">
        <h1 className="layout__title">MiniPedidos.com</h1>
      </header>

      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  )
}
