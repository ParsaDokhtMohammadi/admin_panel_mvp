import { useLocalStorage } from './useLocalStorage'
import type { DashboardStats } from '../types/dashboard'

const defaultStats: DashboardStats = {
  totalRevenue: 0,
  totalOrders: 0,
  totalCustomers: 0,
  totalProducts: 0,
  revenueGrowth: 0,
  ordersGrowth: 0,
  customersGrowth: 0,
  monthlyStats: [],
}

export function useDashboardStats() {
  const [stats] = useLocalStorage<DashboardStats>('admin_stats', defaultStats)
  return stats
}
