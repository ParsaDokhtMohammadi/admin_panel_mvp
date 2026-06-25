import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../../utils/cn'

interface KPICardProps {
  title: string
  value: string
  growth?: number
  growthLabel?: string
  icon: ReactNode
  color?: 'violet' | 'emerald' | 'blue' | 'amber'
  index?: number
}

const colorMap = {
  violet: 'bg-violet-100 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400',
  emerald: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400',
  blue: 'bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400',
  amber: 'bg-amber-100 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400',
}

export function KPICard({ title, value, growth, growthLabel, icon, color = 'violet', index = 0 }: KPICardProps) {
  const isPositive = growth !== undefined && growth >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35, ease: 'easeOut' }}
      className="bg-[var(--bg-surface)] rounded-2xl p-6 border border-[var(--border-color)] hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex items-start justify-between mb-4">
        <p className="text-sm font-medium text-[var(--text-secondary)]">{title}</p>
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', colorMap[color])}>
          {icon}
        </div>
      </div>
      <p className="text-2xl font-bold text-[var(--text-primary)] mb-2">{value}</p>
      {growth !== undefined && (
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              'flex items-center gap-0.5 text-xs font-semibold',
              isPositive ? 'text-emerald-500' : 'text-red-500',
            )}
          >
            <svg className={cn('w-3 h-3', !isPositive && 'rotate-180')} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" />
            </svg>
            {isPositive ? '+' : ''}{growth?.toFixed(1)}%
          </span>
          {growthLabel && <span className="text-xs text-[var(--text-secondary)]">{growthLabel}</span>}
        </div>
      )}
    </motion.div>
  )
}
