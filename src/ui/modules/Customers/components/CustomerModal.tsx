import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Customer } from '../../../../types/customer'
import { Modal } from '../../../components/common/Modal'
import { Button } from '../../../components/common/Button'
import { Input } from '../../../components/common/Input'
import { formatCurrency, formatDate } from '../../../../utils/formatters'

interface CustomerModalProps {
  open: boolean
  onClose: () => void
  customer?: Customer | null
  mode: 'view' | 'edit' | 'create'
  onSave: (data: { name: string; email: string; phone: string; avatarUrl: string }) => void
}

export function CustomerModal({ open, onClose, customer, mode, onSave }: CustomerModalProps) {
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (customer && mode !== 'create') {
      setName(customer.name)
      setEmail(customer.email)
      setPhone(customer.phone)
    } else {
      setName(''); setEmail(''); setPhone('')
    }
    setErrors({})
  }, [customer, mode, open])

  const validate = () => {
    const e: Record<string, string> = {}
    if (!name.trim()) e.name = 'Name is required'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Valid email is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    const [first, last] = name.split(' ')
    onSave({
      name,
      email,
      phone,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${first ?? 'A'}${last ?? 'B'}`,
    })
    onClose()
  }

  const title = mode === 'create' ? t('customers.modal.createTitle') : mode === 'edit' ? t('customers.modal.editTitle') : t('customers.modal.viewTitle')

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="md"
      footer={
        mode !== 'view' ? (
          <>
            <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
            <Button variant="primary" onClick={handleSave}>{t('common.save')}</Button>
          </>
        ) : undefined
      }
    >
      {mode === 'view' && customer ? (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <img src={customer.avatarUrl} alt={customer.name} className="w-16 h-16 rounded-full bg-[var(--border-color)]" />
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">{customer.name}</h3>
              <p className="text-sm text-[var(--text-secondary)]">{customer.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-[var(--bg-base)] rounded-xl p-3">
              <p className="text-[var(--text-secondary)] text-xs mb-1">{t('customers.modal.totalOrders')}</p>
              <p className="text-2xl font-bold text-[var(--text-primary)]">{customer.totalOrders}</p>
            </div>
            <div className="bg-[var(--bg-base)] rounded-xl p-3">
              <p className="text-[var(--text-secondary)] text-xs mb-1">{t('customers.modal.totalSpent')}</p>
              <p className="text-2xl font-bold text-violet-600">{formatCurrency(customer.totalSpent)}</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--text-secondary)]">{t('customers.modal.phone')}</span>
              <span className="font-medium text-[var(--text-primary)]">{customer.phone || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-secondary)]">{t('customers.modal.joinedAt')}</span>
              <span className="font-medium text-[var(--text-primary)]">{formatDate(customer.joinedAt)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-secondary)]">{t('customers.modal.lastOrder')}</span>
              <span className="font-medium text-[var(--text-primary)]">{customer.lastOrderAt ? formatDate(customer.lastOrderAt) : '—'}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <Input label={t('customers.modal.name')} value={name} onChange={e => setName(e.target.value)} error={errors.name} placeholder="John Smith" />
          <Input label={t('customers.modal.email')} type="email" value={email} onChange={e => setEmail(e.target.value)} error={errors.email} placeholder="john@example.com" />
          <Input label={t('customers.modal.phone')} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" />
        </div>
      )}
    </Modal>
  )
}
