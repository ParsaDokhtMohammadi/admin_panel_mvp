import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Product, ProductCategory } from '../../../../types/product'
import { Modal } from '../../../components/common/Modal'
import { Button } from '../../../components/common/Button'
import { Input, Textarea } from '../../../components/common/Input'
import { Select } from '../../../components/common/Select'

const categories: ProductCategory[] = ['Electronics', 'Clothing', 'Food', 'Books', 'Home', 'Sports', 'Beauty', 'Toys']

interface ProductModalProps {
  open: boolean
  onClose: () => void
  product?: Product | null
  mode: 'edit' | 'create'
  onSave: (data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void
}

export function ProductModal({ open, onClose, product, mode, onSave }: ProductModalProps) {
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const [category, setCategory] = useState<ProductCategory>('Electronics')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')
  const [sku, setSku] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (product && mode === 'edit') {
      setName(product.name); setCategory(product.category)
      setPrice(String(product.price)); setStock(String(product.stock))
      setSku(product.sku); setImageUrl(product.imageUrl); setDescription(product.description)
    } else {
      setName(''); setCategory('Electronics'); setPrice(''); setStock('')
      setSku(''); setImageUrl(''); setDescription('')
    }
    setErrors({})
  }, [product, mode, open])

  const validate = () => {
    const e: Record<string, string> = {}
    if (!name.trim()) e.name = 'Name is required'
    if (!price || isNaN(Number(price)) || Number(price) < 0) e.price = 'Valid price required'
    if (!stock || isNaN(Number(stock)) || Number(stock) < 0) e.stock = 'Valid stock required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    onSave({
      name, category,
      price: parseFloat(Number(price).toFixed(2)),
      stock: parseInt(stock, 10),
      sku: sku || `SKU-${Date.now()}`,
      imageUrl: imageUrl || `https://picsum.photos/seed/${name.replace(/\s/g, '')}/400/300`,
      description,
    })
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === 'create' ? t('products.modal.createTitle') : t('products.modal.editTitle')}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={handleSave}>{t('common.save')}</Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <Input label={t('products.fields.name')} value={name} onChange={e => setName(e.target.value)} error={errors.name} placeholder="Product Name" />
          </div>
          <Select
            label={t('products.fields.category')}
            value={category}
            onChange={e => setCategory(e.target.value as ProductCategory)}
            options={categories.map(c => ({ value: c, label: c }))}
          />
          <Input label={t('products.fields.sku')} value={sku} onChange={e => setSku(e.target.value)} placeholder="SKU-0001" />
          <Input label={t('products.fields.price')} type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} error={errors.price} placeholder="29.99" />
          <Input label={t('products.fields.stock')} type="number" min="0" value={stock} onChange={e => setStock(e.target.value)} error={errors.stock} placeholder="100" />
          <div className="col-span-2">
            <Input label={t('products.fields.imageUrl')} value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="https://..." />
          </div>
          <div className="col-span-2">
            <Textarea label={t('products.fields.description')} value={description} onChange={e => setDescription(e.target.value)} rows={3} placeholder="Product description..." />
          </div>
        </div>
      </div>
    </Modal>
  )
}
