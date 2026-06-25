import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useDashboardStats } from '../../../hooks/useDashboardStats'
import { useOrders } from '../../../hooks/useOrders'
import { useCustomers } from '../../../hooks/useCustomers'
import { KPICard } from '../../components/common/KPICard'
import { SalesComboChart } from '../../components/charts/SalesComboChart'
import { RevenueAreaChart } from '../../components/charts/RevenueAreaChart'
import { TopProductsBarChart } from '../../components/charts/TopProductsBarChart'
import { OrdersDonutChart } from '../../components/charts/OrdersDonutChart'
import { SimpleLineChart } from '../../components/charts/SimpleLineChart'
import { formatCurrency } from '../../../utils/formatters'

const STATUS_COLORS: Record<string, string> = {
  pending: '#f59e0b',
  processing: '#3b82f6',
  shipped: '#8b5cf6',
  delivered: '#10b981',
  cancelled: '#ef4444',
}

export default function AnalyticsPage() {
  const { t } = useTranslation()
  const stats = useDashboardStats()
  const { orders } = useOrders()
  const { customers } = useCustomers()
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly')

  const chartData = period === 'monthly' ? stats.monthlyStats.slice(-6) : stats.monthlyStats

  // Product revenue map
  const productRevMap: Record<string, { name: string; revenue: number }> = {}
  orders.forEach(o => {
    o.items.forEach(item => {
      if (!productRevMap[item.productId]) productRevMap[item.productId] = { name: item.productName, revenue: 0 }
      productRevMap[item.productId].revenue += item.quantity * item.unitPrice
    })
  })
  const topProducts = Object.values(productRevMap)
    .sort((a, b) => b.revenue - a.revenue).slice(0, 5)
    .map(p => ({ ...p, name: p.name.length > 18 ? p.name.slice(0, 16) + '…' : p.name }))

  // Order status distribution
  const statusCounts: Record<string, number> = {}
  orders.forEach(o => { statusCounts[o.status] = (statusCounts[o.status] ?? 0) + 1 })
  const statusData = Object.entries(statusCounts).map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value, color: STATUS_COLORS[name] ?? '#6b7280' }))

  // Customer growth line data
  const customerGrowthData = stats.monthlyStats.map(m => ({ label: m.label, newCustomers: m.newCustomers }))

  const totalRevenue = stats.monthlyStats.reduce((s, m) => s + m.revenue, 0)
  const totalOrders = stats.monthlyStats.reduce((s, m) => s + m.orders, 0)
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t('analytics.title')}</h1>
        <div className="flex gap-1 border border-[var(--border-color)] rounded-lg p-0.5">
          {(['monthly', 'yearly'] as const).map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${period === p ? 'bg-violet-600 text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
            >
              {t(`analytics.period.${p}`)}
            </button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title={t('analytics.totalRevenue')}
          value={formatCurrency(totalRevenue)}
          color="violet"
          index={0}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
        <KPICard
          title={t('analytics.totalOrders')}
          value={String(totalOrders)}
          color="blue"
          index={1}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>}
        />
        <KPICard
          title={t('analytics.avgOrderValue')}
          value={formatCurrency(avgOrderValue)}
          color="emerald"
          index={2}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>}
        />
        <KPICard
          title={t('analytics.newCustomers')}
          value={String(customers.length)}
          color="amber"
          index={3}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
        />
      </div>

      {/* Revenue chart + Orders donut */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-[var(--bg-surface)] rounded-2xl p-6 border border-[var(--border-color)]">
          <h2 className="text-base font-semibold text-[var(--text-primary)] mb-4">{t('analytics.revenue')}</h2>
          <SalesComboChart data={chartData} />
        </div>
        <div className="bg-[var(--bg-surface)] rounded-2xl p-6 border border-[var(--border-color)]">
          <h2 className="text-base font-semibold text-[var(--text-primary)] mb-4">{t('analytics.orders')}</h2>
          <OrdersDonutChart data={statusData} />
        </div>
      </div>

      {/* Top products + Customer growth */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="bg-[var(--bg-surface)] rounded-2xl p-6 border border-[var(--border-color)]">
          <h2 className="text-base font-semibold text-[var(--text-primary)] mb-4">{t('analytics.productPerformance')}</h2>
          <TopProductsBarChart data={topProducts} />
        </div>
        <div className="bg-[var(--bg-surface)] rounded-2xl p-6 border border-[var(--border-color)]">
          <h2 className="text-base font-semibold text-[var(--text-primary)] mb-4">{t('analytics.customerGrowth')}</h2>
          <SimpleLineChart data={customerGrowthData} dataKey="newCustomers" color="#10b981" height={220} label="New Customers" />
        </div>
      </div>

      {/* Revenue trend */}
      <div className="bg-[var(--bg-surface)] rounded-2xl p-6 border border-[var(--border-color)]">
        <h2 className="text-base font-semibold text-[var(--text-primary)] mb-4">{t('dashboard.revenueTrend')}</h2>
        <RevenueAreaChart data={stats.monthlyStats} />
      </div>
    </div>
  )
}
