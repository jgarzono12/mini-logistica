import { useOrders } from '../hooks/useOrders'
import OrdersList from '../components/Orders/OrdersList'
import OrdersForm from '../components/Orders/OrdersForm'
import './OrdersPage.css'

export default function OrdersPage() {
  const { orders, loading, error, addOrder, removeOrder, changeOrderStatus } = useOrders()

  if (loading) return <p className="orders-page__state">Cargando...</p>
  if (error) return <p className="orders-page__state orders-page__state--error">{error}</p>

  return (
    <section className="orders-page">
      <header className="orders-page__header">
        <h1 className="orders-page__title">Pedidos</h1>
        <p className="orders-page__subtitle">
          Gestión simple de pedidos
        </p>
      </header>
    
      <div className="orders-page__content">
        <section className="orders-page__form">
          <OrdersForm onCreate={addOrder} />
        </section>
    
        <section className="orders-page__list">
          <header className="orders-page__list-header">
            <h2 className="orders-page__list-title">Cola de pedidos</h2>
            <p className="orders-page__subtitle">
              Aquí visualizarás en tiempo real los pedidos
            </p>
          </header>
    
          <OrdersList
            orders={orders}
            onDelete={removeOrder}
            onStatusChange={changeOrderStatus}
          />
        </section>
      </div>
    </section>

  )
}