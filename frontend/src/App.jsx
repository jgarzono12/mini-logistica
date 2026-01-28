import './App.css'
import { Routes, Route } from 'react-router'
import MainLayout from './layouts/MainLayout'
import OrdersPage from './pages/OrdersPage'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<OrdersPage/>} />
      </Route>
    </Routes>
  )
}

export default App
