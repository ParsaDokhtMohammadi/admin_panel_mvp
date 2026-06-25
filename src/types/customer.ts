export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  avatarUrl: string
  totalOrders: number
  totalSpent: number
  joinedAt: string
  lastOrderAt: string | null
}
