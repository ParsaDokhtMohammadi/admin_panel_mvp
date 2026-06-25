import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useCustomers } from '../../../hooks/useCustomers'
import type { Customer } from '../../../types/customer'
import { Button } from '../../components/common/Button'
import { Pagination } from '../../components/common/Pagination'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import { EmptyState } from '../../components/common/EmptyState'
import { CustomerModal } from './components/CustomerModal'
import { formatCurrency, formatDate } from '../../../utils/formatters'

const PAGE_SIZE = 15

export default function CustomersPage() {
  const { t } = useTranslation()
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useCustomers()

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modalMode, setModalMode] = useState<'view' | 'edit' | 'create' | null>(null)
  const [selected, setSelected] = useState<Customer | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    if (!search) return customers
    const q = search.toLowerCase()
    return customers.filter(c =>
      c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.includes(q)
    )
  }, [customers, search])

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const openCreate = () => { setSelected(null); setModalMode('create') }
  const openView = (c: Customer) => { setSelected(c); setModalMode('view') }
  const openEdit = (c: Customer) => { setSelected(c); setModalMode('edit') }

  const handleSave = (data: Parameters<typeof addCustomer>[0]) => {
    if (modalMode === 'create') addCustomer(data)
    else if (modalMode === 'edit' && selected) updateCustomer(selected.id, data)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t('customers.title')}</h1>
        <Button onClick={openCreate}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          {t('customers.addCustomer')}
        </Button>
      </div>

      <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
        <div className="p-5 border-b border-[var(--border-color)]">
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder={t('customers.search')}
            className="w-full sm:max-w-xs rounded-lg border border-[var(--border-color)] bg-[var(--bg-base)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-violet-500/50"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--border-color)]/20">
                <th className="text-start px-5 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('customers.table.name')}</th>
                <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('customers.table.email')}</th>
                <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('customers.table.phone')}</th>
                <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('customers.table.orders')}</th>
                <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('customers.table.spent')}</th>
                <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('customers.table.joined')}</th>
                <th className="text-end px-5 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('customers.table.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={7}><EmptyState title={t('common.noResults')} /></td></tr>
              ) : paginated.map((c, i) => (
                <motion.tr
                  key={c.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="border-b border-[var(--border-color)]/50 hover:bg-[var(--border-color)]/20 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img src={c.avatarUrl} alt={c.name} className="w-8 h-8 rounded-full bg-[var(--border-color)] shrink-0" />
                      <span className="font-medium text-[var(--text-primary)]">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-[var(--text-secondary)]">{c.email}</td>
                  <td className="px-4 py-4 text-[var(--text-secondary)]">{c.phone || '—'}</td>
                  <td className="px-4 py-4 font-medium text-[var(--text-primary)]">{c.totalOrders}</td>
                  <td className="px-4 py-4 font-semibold text-violet-600">{formatCurrency(c.totalSpent)}</td>
                  <td className="px-4 py-4 text-[var(--text-secondary)]">{formatDate(c.joinedAt)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openView(c)} className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-950/30 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      </button>
                      <button onClick={() => openEdit(c)} className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </button>
                      <button onClick={() => setDeleteId(c.id)} className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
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

      <CustomerModal
        open={modalMode !== null}
        onClose={() => { setModalMode(null); setSelected(null) }}
        customer={selected}
        mode={modalMode ?? 'view'}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => { if (deleteId) { deleteCustomer(deleteId); setDeleteId(null) } }}
        message={t('customers.confirmDelete')}
      />
    </div>
  )
}
