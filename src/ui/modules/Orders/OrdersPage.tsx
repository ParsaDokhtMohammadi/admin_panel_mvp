import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useOrders } from '../../../hooks/useOrders'
import { useCustomers } from '../../../hooks/useCustomers'
import { useProducts } from '../../../hooks/useProducts'
import type { Order, OrderStatus } from '../../../types/order'
import { Button } from '../../components/common/Button'
import { OrderStatusBadge } from '../../components/common/Badge'
import { Pagination } from '../../components/common/Pagination'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import { EmptyState } from '../../components/common/EmptyState'
import { OrderModal } from './components/OrderModal'
import { formatCurrency, formatDate } from '../../../utils/formatters'

type SortKey = 'createdAt' | 'total' | 'status'
type SortDir = 'asc' | 'desc'

const PAGE_SIZE = 15

export default function OrdersPage() {
  const { t } = useTranslation()
  const { orders, addOrder, updateOrder, deleteOrder } = useOrders()
  const { customers } = useCustomers()
  const { products } = useProducts()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all')
  const [sortKey, setSortKey] = useState<SortKey>('createdAt')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [page, setPage] = useState(1)
  const [modalMode, setModalMode] = useState<'view' | 'edit' | 'create' | null>(null)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    let list = [...orders]
    if (search) list = list.filter(o => o.customerName.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search))
    if (statusFilter !== 'all') list = list.filter(o => o.status === statusFilter)
    list.sort((a, b) => {
      let cmp = 0
      if (sortKey === 'createdAt') cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      else if (sortKey === 'total') cmp = a.total - b.total
      else cmp = a.status.localeCompare(b.status)
      return sortDir === 'asc' ? cmp : -cmp
    })
    return list
  }, [orders, search, statusFilter, sortKey, sortDir])

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  const openCreate = () => { setSelectedOrder(null); setModalMode('create') }
  const openView = (o: Order) => { setSelectedOrder(o); setModalMode('view') }
  const openEdit = (o: Order) => { setSelectedOrder(o); setModalMode('edit') }

  const handleSave = (data: Parameters<typeof addOrder>[0]) => {
    if (modalMode === 'create') addOrder(data)
    else if (modalMode === 'edit' && selectedOrder) updateOrder(selectedOrder.id, data)
  }

  const statusFilterOptions: Array<{ value: OrderStatus | 'all'; label: string }> = [
    { value: 'all', label: t('orders.filter.all') },
    { value: 'pending', label: t('orders.filter.pending') },
    { value: 'processing', label: t('orders.filter.processing') },
    { value: 'shipped', label: t('orders.filter.shipped') },
    { value: 'delivered', label: t('orders.filter.delivered') },
    { value: 'cancelled', label: t('orders.filter.cancelled') },
  ]

  const SortIcon = ({ k }: { k: SortKey }) => (
    <svg className={`w-3 h-3 inline-block ms-1 ${sortKey === k ? 'text-violet-500' : 'text-[var(--text-secondary)]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortKey === k && sortDir === 'asc' ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'} />
    </svg>
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t('orders.title')}</h1>
        <Button onClick={openCreate}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {t('orders.newOrder')}
        </Button>
      </div>

      <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 p-5 border-b border-[var(--border-color)]">
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder={t('orders.search')}
            className="flex-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-base)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-violet-500/50"
          />
          <select
            value={statusFilter}
            onChange={e => { setStatusFilter(e.target.value as OrderStatus | 'all'); setPage(1) }}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-base)] px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-violet-500/50"
          >
            {statusFilterOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--border-color)]/20">
                <th className="text-start px-5 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('orders.table.id')}</th>
                <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('orders.table.customer')}</th>
                <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide cursor-pointer select-none" onClick={() => toggleSort('createdAt')}>
                  {t('orders.table.date')}<SortIcon k="createdAt" />
                </th>
                <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('orders.table.items')}</th>
                <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide cursor-pointer select-none" onClick={() => toggleSort('total')}>
                  {t('orders.table.total')}<SortIcon k="total" />
                </th>
                <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide cursor-pointer select-none" onClick={() => toggleSort('status')}>
                  {t('orders.table.status')}<SortIcon k="status" />
                </th>
                <th className="text-end px-5 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('orders.table.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={7}><EmptyState title={t('common.noResults')} /></td></tr>
              ) : paginated.map((order, i) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="border-b border-[var(--border-color)]/50 hover:bg-[var(--border-color)]/20 transition-colors"
                >
                  <td className="px-5 py-4 font-mono text-xs text-[var(--text-secondary)]">#{order.id.slice(0, 8)}</td>
                  <td className="px-4 py-4 font-medium text-[var(--text-primary)]">{order.customerName}</td>
                  <td className="px-4 py-4 text-[var(--text-secondary)]">{formatDate(order.createdAt)}</td>
                  <td className="px-4 py-4 text-[var(--text-secondary)]">{order.items.length}</td>
                  <td className="px-4 py-4 font-semibold text-[var(--text-primary)]">{formatCurrency(order.total)}</td>
                  <td className="px-4 py-4"><OrderStatusBadge status={order.status} /></td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openView(order)} className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-950/30 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      </button>
                      <button onClick={() => openEdit(order)} className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </button>
                      <button onClick={() => setDeleteId(order.id)} className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5">
          <Pagination page={page} pageSize={PAGE_SIZE} total={filtered.length} onChange={setPage} />
        </div>
      </div>

      <OrderModal
        open={modalMode !== null}
        onClose={() => { setModalMode(null); setSelectedOrder(null) }}
        order={selectedOrder}
        mode={modalMode ?? 'view'}
        customers={customers}
        products={products}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => { if (deleteId) { deleteOrder(deleteId); setDeleteId(null) } }}
        message={t('orders.confirmDelete')}
      />
    </div>
  )
}
