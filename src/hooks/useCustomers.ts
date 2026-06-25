import { toast } from 'sonner'
import type { Customer } from '../types/customer'
import { useLocalStorage } from './useLocalStorage'

export function useCustomers() {
  const [customers, setCustomers] = useLocalStorage<Customer[]>('admin_customers', [])

  const addCustomer = (data: Omit<Customer, 'id' | 'joinedAt' | 'totalOrders' | 'totalSpent' | 'lastOrderAt'>) => {
    const customer: Customer = {
      ...data,
      id: crypto.randomUUID(),
      totalOrders: 0,
      totalSpent: 0,
      joinedAt: new Date().toISOString(),
      lastOrderAt: null,
    }
    setCustomers(prev => [customer, ...prev])
    toast.success('Customer created successfully')
    return customer
  }

  const updateCustomer = (id: string, data: Partial<Omit<Customer, 'id' | 'joinedAt'>>) => {
    setCustomers(prev =>
      prev.map(c => (c.id === id ? { ...c, ...data } : c)),
    )
    toast.success('Customer updated successfully')
  }

  const deleteCustomer = (id: string) => {
    setCustomers(prev => prev.filter(c => c.id !== id))
    toast.success('Customer deleted successfully')
  }

  const getCustomerById = (id: string) => customers.find(c => c.id === id)

  const latestCustomers = [...customers]
    .sort((a, b) => new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime())
    .slice(0, 5)

  return { customers, addCustomer, updateCustomer, deleteCustomer, getCustomerById, latestCustomers }
}
