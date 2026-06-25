export type ProductCategory =
  | 'Electronics'
  | 'Clothing'
  | 'Food'
  | 'Books'
  | 'Home'
  | 'Sports'
  | 'Beauty'
  | 'Toys'

export interface Product {
  id: string
  name: string
  category: ProductCategory
  price: number
  stock: number
  imageUrl: string
  description: string
  sku: string
  createdAt: string
  updatedAt: string
}
