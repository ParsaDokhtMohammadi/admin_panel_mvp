import { toast } from 'sonner'
import type { Product } from '../types/product'
import { useLocalStorage } from './useLocalStorage'

export function useProducts() {
  const [products, setProducts] = useLocalStorage<Product[]>('admin_products', [])

  const addProduct = (data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const product: Product = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setProducts(prev => [product, ...prev])
    toast.success('Product created successfully')
    return product
  }

  const updateProduct = (id: string, data: Partial<Omit<Product, 'id' | 'createdAt'>>) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p)),
    )
    toast.success('Product updated successfully')
  }

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id))
    toast.success('Product deleted successfully')
  }

  const getProductById = (id: string) => products.find(p => p.id === id)

  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock < 10)

  return { products, addProduct, updateProduct, deleteProduct, getProductById, lowStockProducts }
}
