import { toast } from 'sonner'
import type { Order } from '../types/order'
import { useLocalStorage } from './useLocalStorage'

export function useOrders() {
  const [orders, setOrders] = useLocalStorage<Order[]>('admin_orders', [])

  const addOrder = (data: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => {
    const order: Order = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setOrders(prev => [order, ...prev])
    toast.success('Order created successfully')
    return order
  }

  const updateOrder = (id: string, data: Partial<Omit<Order, 'id' | 'createdAt'>>) => {
    setOrders(prev =>
      prev.map(o => (o.id === id ? { ...o, ...data, updatedAt: new Date().toISOString() } : o)),
    )
    toast.success('Order updated successfully')
  }

  const deleteOrder = (id: string) => {
    setOrders(prev => prev.filter(o => o.id !== id))
    toast.success('Order deleted successfully')
  }

  const getOrderById = (id: string) => orders.find(o => o.id === id)

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10)

  return { orders, addOrder, updateOrder, deleteOrder, getOrderById, recentOrders }
}
