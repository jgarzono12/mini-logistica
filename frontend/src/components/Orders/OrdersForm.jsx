import { useState } from 'react'
import './OrdersForm.css'

export default function OrdersForm({ onCreate }) {
  const [cliente, setCliente] = useState('')
  const [producto, setProducto] = useState('')
  const [estado, setEstado] = useState('pendiente')

  function handleSubmit(e) {
    e.preventDefault()

    if (!cliente.trim() || !producto.trim()) return

    onCreate({
      cliente,
      producto,
      estado
    })

    setCliente('')
    setProducto('')
    setEstado('pendiente')
  }

  return (
    <form className="orders-form" onSubmit={handleSubmit}>
      <input
        className="orders-form__input"
        type="text"
        placeholder="Cliente"
        value={cliente}
        onChange={e => setCliente(e.target.value)}
      />
    
      <textarea
        className="orders-form__textarea"
        placeholder="Detalle del pedido"
        value={producto}
        onChange={e => setProducto(e.target.value)}
        rows={3}
      />
    
      <button className="orders-form__button" type="submit">
        Crear pedido
      </button>
    </form>
  )
}
