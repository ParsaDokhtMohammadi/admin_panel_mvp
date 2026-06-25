import { cn } from '../../../utils/cn'

interface BadgeProps {
  label: string
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple'
  size?: 'sm' | 'md'
}

const variantClasses = {
  default: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400',
  danger: 'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400',
  info: 'bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400',
  purple: 'bg-violet-100 text-violet-700 dark:bg-violet-950/50 dark:text-violet-400',
}

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
}

export function Badge({ label, variant = 'default', size = 'md' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        variantClasses[variant],
        sizeClasses[size],
      )}
    >
      {label}
    </span>
  )
}

export function OrderStatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; variant: BadgeProps['variant'] }> = {
    pending: { label: 'Pending', variant: 'warning' },
    processing: { label: 'Processing', variant: 'info' },
    shipped: { label: 'Shipped', variant: 'purple' },
    delivered: { label: 'Delivered', variant: 'success' },
    cancelled: { label: 'Cancelled', variant: 'danger' },
  }
  const cfg = map[status] ?? { label: status, variant: 'default' }
  return <Badge label={cfg.label} variant={cfg.variant} />
}

export function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) return <Badge label="Out of Stock" variant="danger" />
  if (stock < 10) return <Badge label="Low Stock" variant="warning" />
  return <Badge label="In Stock" variant="success" />
}
