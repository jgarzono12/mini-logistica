import './OrdersList.css'

export default function OrdersList({ orders, onDelete, onStatusChange }) {

    if (!orders.length) {
        return <p>No hay pedidos aún.</p>
    }

    function formatDate(dateString) {
        const date = new Date(dateString + 'Z')
        
        return date.toLocaleString('es-CO', {
            timeZone: 'America/Bogota',
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        })
    }

    return (
      <ul className="orders-list">
        {orders.map(order => (
          <li key={order.id} className="orders-list__item">
        
            {/* ID a la izquierda */}
            <div className="orders-list__id-wrapper">
              <span className="orders-list__id">#{order.id}</span>
            </div>  
            {/* Contenido principal */}
            <div className="orders-list__content">
              <span className="orders-list__cliente">
                  {order.cliente}
              </span>   
              <span className="orders-list__producto">
                  {order.producto}
              </span>   
              <span className="orders-list__date">
                  {formatDate(order.created_at)}
              </span>
            </div>  
            {/* Acciones */}
            <div className="orders-list__actions">
              <select
                className={`orders-list__estado orders-list__estado--${order.estado}`}
                value={order.estado}
                onChange={e => onStatusChange(order.id, e.target.value)}
              >
                <option value="pendiente">Pendiente</option>
                <option value="en_proceso">En proceso</option>
                <option value="entregado">Entregado</option>
              </select> 
              <button
                className="orders-list__delete"
                onClick={() => onDelete(order.id)}
              >
                ✕ Borrar
              </button>
            </div>
          </li>
        ))}
      </ul>
    )
}
