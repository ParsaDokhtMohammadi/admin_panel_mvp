import { cn } from '../../../utils/cn'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-lg bg-[var(--border-color)]/60',
        className,
      )}
    />
  )
}

export function KPICardSkeleton() {
  return (
    <div className="bg-[var(--bg-surface)] rounded-2xl p-5 border border-[var(--border-color)]">
      <Skeleton className="h-4 w-28 mb-4" />
      <Skeleton className="h-8 w-36 mb-3" />
      <Skeleton className="h-3 w-24" />
    </div>
  )
}

export function TableRowSkeleton({ cols = 6 }: { cols?: number }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <Skeleton className="h-4 w-full" />
        </td>
      ))}
    </tr>
  )
}
