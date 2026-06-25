import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { useDashboardStats } from '../../../hooks/useDashboardStats'
import { useOrders } from '../../../hooks/useOrders'
import { useProducts } from '../../../hooks/useProducts'
import { useCustomers } from '../../../hooks/useCustomers'
import { KPICard } from '../../components/common/KPICard'
import { SalesComboChart } from '../../components/charts/SalesComboChart'
import { TopProductsBarChart } from '../../components/charts/TopProductsBarChart'
import { RevenueAreaChart } from '../../components/charts/RevenueAreaChart'
import { OrderStatusBadge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { formatCurrency, formatDate } from '../../../utils/formatters'

const periodOptions = [3, 6, 12]

export default function DashboardPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const stats = useDashboardStats()
  const { recentOrders } = useOrders()
  const { products, lowStockProducts } = useProducts()
  const { latestCustomers } = useCustomers()
  const [period, setPeriod] = useState(6)

  const chartData = stats.monthlyStats.slice(-period)

  // Top 5 products by revenue (derived from orders)
  const { orders } = useOrders()
  const productRevMap: Record<string, { name: string; revenue: number }> = {}
  orders.forEach(o => {
    o.items.forEach(item => {
      if (!productRevMap[item.productId]) {
        productRevMap[item.productId] = { name: item.productName, revenue: 0 }
      }
      productRevMap[item.productId].revenue += item.quantity * item.unitPrice
    })
  })
  const topProducts = Object.values(productRevMap)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)
    .map(p => ({ ...p, name: p.name.length > 18 ? p.name.slice(0, 16) + '…' : p.name }))

  return (
    <div className="space-y-8">
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <KPICard
          title={t('dashboard.kpi.revenue')}
          value={formatCurrency(stats.totalRevenue)}
          growth={stats.revenueGrowth}
          growthLabel={t('dashboard.kpi.growth')}
          color="violet"
          index={0}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <KPICard
          title={t('dashboard.kpi.orders')}
          value={String(stats.totalOrders)}
          growth={stats.ordersGrowth}
          growthLabel={t('dashboard.kpi.growth')}
          color="blue"
          index={1}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          }
        />
        <KPICard
          title={t('dashboard.kpi.customers')}
          value={String(stats.totalCustomers)}
          growth={stats.customersGrowth}
          growthLabel={t('dashboard.kpi.growth')}
          color="emerald"
          index={2}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          }
        />
        <KPICard
          title={t('dashboard.kpi.products')}
          value={String(products.length)}
          color="amber"
          index={3}
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          }
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Sales chart */}
        <div className="xl:col-span-2 bg-[var(--bg-surface)] rounded-2xl p-6 border border-[var(--border-color)]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">{t('dashboard.salesChart')}</h2>
            <div className="flex gap-1">
              {periodOptions.map(p => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    period === p
                      ? 'bg-violet-600 text-white'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--border-color)]/50'
                  }`}
                >
                  {p}m
                </button>
              ))}
            </div>
          </div>
          <SalesComboChart data={chartData} />
        </div>

        {/* Revenue trend */}
        <div className="bg-[var(--bg-surface)] rounded-2xl p-6 border border-[var(--border-color)]">
          <h2 className="text-base font-semibold text-[var(--text-primary)] mb-4">{t('dashboard.revenueTrend')}</h2>
          <RevenueAreaChart data={chartData} />
        </div>
      </div>

      {/* Top Products + Quick Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 bg-[var(--bg-surface)] rounded-2xl p-6 border border-[var(--border-color)]">
          <h2 className="text-base font-semibold text-[var(--text-primary)] mb-4">{t('dashboard.topProducts')}</h2>
          <TopProductsBarChart data={topProducts} />
        </div>

        {/* Quick Actions */}
        <div className="bg-[var(--bg-surface)] rounded-2xl p-6 border border-[var(--border-color)]">
          <h2 className="text-base font-semibold text-[var(--text-primary)] mb-4">{t('dashboard.quickActions')}</h2>
          <div className="space-y-3">
            <Button className="w-full" variant="primary" onClick={() => navigate('/products')}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {t('dashboard.addProduct')}
            </Button>
            <Button className="w-full" variant="secondary" onClick={() => navigate('/orders')}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {t('dashboard.addOrder')}
            </Button>
            <Button className="w-full" variant="secondary" onClick={() => navigate('/customers')}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {t('dashboard.addCustomer')}
            </Button>
            <Button className="w-full" variant="ghost" onClick={() => navigate('/analytics')}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              View Analytics
            </Button>
          </div>
        </div>
      </div>

      {/* Recent Orders + Low Stock + Latest Customers */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Recent Orders */}
        <div className="xl:col-span-2 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)]">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">{t('dashboard.recentOrders')}</h2>
            <Button size="sm" variant="ghost" onClick={() => navigate('/orders')}>
              {t('dashboard.viewAll')}
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)]">
                  <th className="text-start px-5 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">
                    {t('orders.table.customer')}
                  </th>
                  <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">
                    {t('orders.table.date')}
                  </th>
                  <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">
                    {t('orders.table.total')}
                  </th>
                  <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">
                    {t('orders.table.status')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.slice(0, 6).map(order => (
                  <tr key={order.id} className="border-b border-[var(--border-color)]/50 hover:bg-[var(--border-color)]/20 transition-colors">
                    <td className="px-5 py-3 font-medium text-[var(--text-primary)]">{order.customerName}</td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">{formatDate(order.createdAt)}</td>
                    <td className="px-4 py-3 font-semibold text-[var(--text-primary)]">{formatCurrency(order.total)}</td>
                    <td className="px-4 py-3"><OrderStatusBadge status={order.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column: Low Stock + Latest Customers */}
        <div className="space-y-4">
          {/* Low Stock */}
          <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)]">
              <h2 className="text-base font-semibold text-[var(--text-primary)]">{t('dashboard.lowStock')}</h2>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400">
                {lowStockProducts.length}
              </span>
            </div>
            <div className="divide-y divide-[var(--border-color)]/50">
              {lowStockProducts.slice(0, 4).map(p => (
                <div key={p.id} className="flex items-center justify-between px-5 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">{p.name}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{p.category}</p>
                  </div>
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400 shrink-0 ms-2">
                    {p.stock} left
                  </span>
                </div>
              ))}
              {lowStockProducts.length === 0 && (
                <p className="text-sm text-[var(--text-secondary)] px-5 py-4 text-center">All products well-stocked</p>
              )}
            </div>
          </div>

          {/* Latest Customers */}
          <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)]">
              <h2 className="text-base font-semibold text-[var(--text-primary)]">{t('dashboard.latestCustomers')}</h2>
              <Button size="sm" variant="ghost" onClick={() => navigate('/customers')}>
                {t('dashboard.viewAll')}
              </Button>
            </div>
            <div className="divide-y divide-[var(--border-color)]/50">
              {latestCustomers.map(c => (
                <div key={c.id} className="flex items-center gap-3 px-5 py-3">
                  <img
                    src={c.avatarUrl}
                    alt={c.name}
                    className="w-8 h-8 rounded-full bg-[var(--border-color)] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">{c.name}</p>
                    <p className="text-xs text-[var(--text-secondary)] truncate">{c.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
