import { useEffect, useState } from 'react'
import { getOrders, createOrder, deleteOrder, updateOrderStatus } from '../services/ordersService'

export function useOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadOrders()
  }, [])

    async function loadOrders() {
        try {
          setLoading(true)
          const data = await getOrders()
          setOrders(data)
        } catch (err) {
          console.error('Error cargando pedidos:', err)
          setError(err.message)
        } finally {
          setLoading(false)
        }
    }

    async function addOrder(order) {
        try {
          await createOrder(order)
          loadOrders()
        } catch (err) {
          console.error('Error creando pedido:', err)
        }
    }

    async function removeOrder(id) {
        try {
          await deleteOrder(id)
          setOrders(prev => prev.filter(order => order.id !== id))
        } catch (err) {
          setError(err.message)
        }
    }

    async function changeOrderStatus(id, estado) {
        try {
          const updated = await updateOrderStatus(id, estado)

          setOrders(prev =>
            prev.map(order =>
              order.id === id ? updated : order
            )
          )
        } catch (err) {
          setError(err.message)
        }
    }

    return { 
        orders,
        loading,
        error,
        addOrder,
        removeOrder,
        changeOrderStatus
    }
}