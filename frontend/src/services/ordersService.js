import { supabase } from '../api/supabaseClient'

export async function getOrders() {
  const { data, error } = await supabase
    .from('pedidos')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function createOrder(order) {
  const { data, error } = await supabase
    .from('pedidos')
    .insert([
      {
        cliente: order.cliente,
        producto: order.producto,
        estado: order.estado
      }
    ])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteOrder(id) {
  const { error } = await supabase
    .from('pedidos')
    .delete()
    .eq('id', id)

  if (error) throw error
}

export async function updateOrderStatus(id, estado) {
  const { data, error } = await supabase
    .from('pedidos')
    .update({ estado })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}