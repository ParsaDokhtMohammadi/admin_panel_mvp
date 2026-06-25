import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Order, OrderItem, OrderStatus } from '../../../../types/order'
import type { Product } from '../../../../types/product'
import { Modal } from '../../../components/common/Modal'
import { Button } from '../../../components/common/Button'
import { Select } from '../../../components/common/Select'
import { OrderStatusBadge } from '../../../components/common/Badge'
import { formatCurrency, formatDate } from '../../../../utils/formatters'

interface OrderModalProps {
  open: boolean
  onClose: () => void
  order?: Order | null
  mode: 'view' | 'edit' | 'create'
  customers: Array<{ id: string; name: string }>
  products: Product[]
  onSave: (data: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => void
}

const statusOptions: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

export function OrderModal({ open, onClose, order, mode, customers, products, onSave }: OrderModalProps) {
  const { t } = useTranslation()
  const [customerId, setCustomerId] = useState('')
  const [status, setStatus] = useState<OrderStatus>('pending')
  const [items, setItems] = useState<OrderItem[]>([])

  useEffect(() => {
    if (order && (mode === 'edit' || mode === 'view')) {
      setCustomerId(order.customerId)
      setStatus(order.status)
      setItems(order.items)
    } else {
      setCustomerId(customers[0]?.id ?? '')
      setStatus('pending')
      setItems([])
    }
  }, [order, mode, customers])

  const addItem = () => {
    const p = products[0]
    if (!p) return
    setItems(prev => [...prev, { productId: p.id, productName: p.name, quantity: 1, unitPrice: p.price }])
  }

  const removeItem = (i: number) => setItems(prev => prev.filter((_, idx) => idx !== i))

  const updateItem = (i: number, field: keyof OrderItem, value: string | number) => {
    setItems(prev => prev.map((item, idx) => {
      if (idx !== i) return item
      if (field === 'productId') {
        const p = products.find(pr => pr.id === value)
        return p ? { ...item, productId: p.id, productName: p.name, unitPrice: p.price } : item
      }
      return { ...item, [field]: field === 'quantity' ? Number(value) : value }
    }))
  }

  const total = items.reduce((s, it) => s + it.quantity * it.unitPrice, 0)
  const customer = customers.find(c => c.id === customerId)

  const handleSave = () => {
    if (!customer || items.length === 0) return
    onSave({ customerId, customerName: customer.name, items, total, status })
    onClose()
  }

  const title = mode === 'create' ? t('orders.modal.createTitle') : mode === 'edit' ? t('orders.modal.editTitle') : t('orders.modal.viewTitle')

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="xl"
      footer={
        mode !== 'view' ? (
          <>
            <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
            <Button variant="primary" onClick={handleSave} disabled={items.length === 0}>{t('common.save')}</Button>
          </>
        ) : undefined
      }
    >
      {mode === 'view' && order ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[var(--text-secondary)] mb-0.5">{t('orders.table.id')}</p>
              <p className="font-mono font-medium text-[var(--text-primary)]">#{order.id.slice(0, 8)}</p>
            </div>
            <div>
              <p className="text-[var(--text-secondary)] mb-0.5">{t('orders.table.status')}</p>
              <OrderStatusBadge status={order.status} />
            </div>
            <div>
              <p className="text-[var(--text-secondary)] mb-0.5">{t('orders.table.customer')}</p>
              <p className="font-medium text-[var(--text-primary)]">{order.customerName}</p>
            </div>
            <div>
              <p className="text-[var(--text-secondary)] mb-0.5">{t('orders.table.date')}</p>
              <p className="font-medium text-[var(--text-primary)]">{formatDate(order.createdAt)}</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)] mb-2">{t('orders.modal.products')}</p>
            <div className="border border-[var(--border-color)] rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-[var(--border-color)]/30">
                  <tr>
                    <th className="text-start px-4 py-2 text-xs font-medium text-[var(--text-secondary)]">{t('orders.modal.product')}</th>
                    <th className="text-end px-4 py-2 text-xs font-medium text-[var(--text-secondary)]">{t('orders.modal.quantity')}</th>
                    <th className="text-end px-4 py-2 text-xs font-medium text-[var(--text-secondary)]">{t('orders.modal.unitPrice')}</th>
                    <th className="text-end px-4 py-2 text-xs font-medium text-[var(--text-secondary)]">{t('orders.modal.subtotal')}</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item, i) => (
                    <tr key={i} className="border-t border-[var(--border-color)]">
                      <td className="px-4 py-2 text-[var(--text-primary)]">{item.productName}</td>
                      <td className="px-4 py-2 text-end text-[var(--text-secondary)]">{item.quantity}</td>
                      <td className="px-4 py-2 text-end text-[var(--text-secondary)]">{formatCurrency(item.unitPrice)}</td>
                      <td className="px-4 py-2 text-end font-semibold text-[var(--text-primary)]">{formatCurrency(item.quantity * item.unitPrice)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2 border-[var(--border-color)]">
                  <tr>
                    <td colSpan={3} className="px-4 py-2 text-end font-semibold text-[var(--text-primary)]">{t('orders.modal.orderTotal')}</td>
                    <td className="px-4 py-2 text-end font-bold text-violet-600">{formatCurrency(order.total)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Select
              label={t('orders.modal.customer')}
              value={customerId}
              onChange={e => setCustomerId(e.target.value)}
              options={customers.map(c => ({ value: c.id, label: c.name }))}
            />
            <Select
              label={t('orders.modal.status')}
              value={status}
              onChange={e => setStatus(e.target.value as OrderStatus)}
              options={statusOptions.map(s => ({ value: s, label: t(`orders.filter.${s}`) }))}
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-[var(--text-primary)]">{t('orders.modal.products')}</p>
              <Button size="sm" variant="ghost" onClick={addItem}>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                {t('orders.modal.addItem')}
              </Button>
            </div>
            <div className="space-y-2">
              {items.map((item, i) => (
                <div key={i} className="grid grid-cols-12 gap-2 items-end">
                  <div className="col-span-5">
                    <select
                      value={item.productId}
                      onChange={e => updateItem(i, 'productId', e.target.value)}
                      className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2 py-1.5 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                    >
                      {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={e => updateItem(i, 'quantity', e.target.value)}
                      className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2 py-1.5 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                    />
                  </div>
                  <div className="col-span-3 text-sm text-[var(--text-secondary)] py-1.5">
                    {formatCurrency(item.quantity * item.unitPrice)}
                  </div>
                  <div className="col-span-2">
                    <Button size="sm" variant="ghost" onClick={() => removeItem(i)}>
                      <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            {items.length > 0 && (
              <div className="mt-3 pt-3 border-t border-[var(--border-color)] flex justify-end">
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  {t('orders.modal.orderTotal')}: <span className="text-violet-600">{formatCurrency(total)}</span>
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}
