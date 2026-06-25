import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useProducts } from '../../../hooks/useProducts'
import type { Product, ProductCategory } from '../../../types/product'
import { Button } from '../../components/common/Button'
import { Badge, StockBadge } from '../../components/common/Badge'
import { Pagination } from '../../components/common/Pagination'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import { EmptyState } from '../../components/common/EmptyState'
import { ProductModal } from './components/ProductModal'
import { formatCurrency } from '../../../utils/formatters'

type ViewMode = 'grid' | 'table'
const PAGE_SIZE = 12
const categories: ProductCategory[] = ['Electronics', 'Clothing', 'Food', 'Books', 'Home', 'Sports', 'Beauty', 'Toys']

export default function ProductsPage() {
  const { t } = useTranslation()
  const { products, addProduct, updateProduct, deleteProduct } = useProducts()

  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | 'all'>('all')
  const [stockFilter, setStockFilter] = useState<'all' | 'inStock' | 'lowStock' | 'outOfStock'>('all')
  const [view, setView] = useState<ViewMode>('table')
  const [page, setPage] = useState(1)
  const [modalMode, setModalMode] = useState<'edit' | 'create' | null>(null)
  const [selected, setSelected] = useState<Product | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    let list = [...products]
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
    if (categoryFilter !== 'all') list = list.filter(p => p.category === categoryFilter)
    if (stockFilter === 'inStock') list = list.filter(p => p.stock >= 10)
    else if (stockFilter === 'lowStock') list = list.filter(p => p.stock > 0 && p.stock < 10)
    else if (stockFilter === 'outOfStock') list = list.filter(p => p.stock === 0)
    return list
  }, [products, search, categoryFilter, stockFilter])

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const openCreate = () => { setSelected(null); setModalMode('create') }
  const openEdit = (p: Product) => { setSelected(p); setModalMode('edit') }

  const handleSave = (data: Parameters<typeof addProduct>[0]) => {
    if (modalMode === 'create') addProduct(data)
    else if (modalMode === 'edit' && selected) updateProduct(selected.id, data)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t('products.title')}</h1>
        <Button onClick={openCreate}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          {t('products.addProduct')}
        </Button>
      </div>

      <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 p-5 border-b border-[var(--border-color)]">
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder={t('products.search')}
            className="flex-1 min-w-[160px] rounded-lg border border-[var(--border-color)] bg-[var(--bg-base)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-violet-500/50"
          />
          <select
            value={categoryFilter}
            onChange={e => { setCategoryFilter(e.target.value as ProductCategory | 'all'); setPage(1) }}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-base)] px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-violet-500/50"
          >
            <option value="all">{t('products.filter.allCategories')}</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            value={stockFilter}
            onChange={e => { setStockFilter(e.target.value as typeof stockFilter); setPage(1) }}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-base)] px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-violet-500/50"
          >
            <option value="all">{t('products.filter.allStock')}</option>
            <option value="inStock">{t('products.filter.inStock')}</option>
            <option value="lowStock">{t('products.filter.lowStock')}</option>
            <option value="outOfStock">{t('products.filter.outOfStock')}</option>
          </select>
          {/* View toggle */}
          <div className="flex gap-1 border border-[var(--border-color)] rounded-lg p-0.5">
            {(['table', 'grid'] as ViewMode[]).map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${view === v ? 'bg-violet-600 text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
              >
                {t(`products.view.${v}`)}
              </button>
            ))}
          </div>
        </div>

        {view === 'grid' ? (
          <div className="p-4">
            {paginated.length === 0 ? (
              <EmptyState title={t('common.noResults')} />
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {paginated.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="bg-[var(--bg-base)] rounded-xl overflow-hidden border border-[var(--border-color)] group"
                  >
                    <div className="relative aspect-square overflow-hidden bg-[var(--border-color)]/30">
                      <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onError={e => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${p.id.slice(0,6)}/400/300` }} />
                      <div className="absolute top-2 end-2">
                        <StockBadge stock={p.stock} />
                      </div>
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-semibold text-[var(--text-primary)] truncate mb-1">{p.name}</p>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-[var(--text-secondary)]">{p.category}</span>
                        <span className="text-sm font-bold text-violet-600">{formatCurrency(p.price)}</span>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost" className="flex-1 justify-center" onClick={() => openEdit(p)}>
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </Button>
                        <Button size="sm" variant="ghost" className="flex-1 justify-center text-red-500 hover:text-red-600" onClick={() => setDeleteId(p.id)}>
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--border-color)]/20">
                  <th className="text-start px-5 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('products.table.product')}</th>
                  <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('products.table.category')}</th>
                  <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('products.table.sku')}</th>
                  <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('products.table.price')}</th>
                  <th className="text-start px-4 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('products.table.stock')}</th>
                  <th className="text-end px-5 py-3 text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">{t('products.table.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr><td colSpan={6}><EmptyState title={t('common.noResults')} /></td></tr>
                ) : paginated.map((p, i) => (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className="border-b border-[var(--border-color)]/50 hover:bg-[var(--border-color)]/20 transition-colors"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.imageUrl} alt={p.name} className="w-10 h-10 rounded-lg object-cover bg-[var(--border-color)]" onError={e => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${p.id.slice(0,6)}/400/300` }} />
                        <div>
                          <p className="font-medium text-[var(--text-primary)]">{p.name}</p>
                          <p className="text-xs text-[var(--text-secondary)] truncate max-w-[200px]">{p.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge label={p.category} variant="purple" size="sm" />
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">{p.sku}</td>
                    <td className="px-4 py-3 font-semibold text-[var(--text-primary)]">{formatCurrency(p.price)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[var(--text-primary)]">{p.stock}</span>
                        <StockBadge stock={p.stock} />
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </button>
                        <button onClick={() => setDeleteId(p.id)} className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="px-5">
          <Pagination page={page} pageSize={PAGE_SIZE} total={filtered.length} onChange={setPage} />
        </div>
      </div>

      <ProductModal
        open={modalMode !== null}
        onClose={() => { setModalMode(null); setSelected(null) }}
        product={selected}
        mode={modalMode ?? 'create'}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => { if (deleteId) { deleteProduct(deleteId); setDeleteId(null) } }}
        message={t('products.confirmDelete')}
      />
    </div>
  )
}
