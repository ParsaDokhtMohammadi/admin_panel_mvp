export interface MonthlyStat {
  month: string
  label: string
  revenue: number
  orders: number
  newCustomers: number
}

export interface DashboardStats {
  totalRevenue: number
  totalOrders: number
  totalCustomers: number
  totalProducts: number
  revenueGrowth: number
  ordersGrowth: number
  customersGrowth: number
  monthlyStats: MonthlyStat[]
}
