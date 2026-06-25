import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useTheme } from '../../../context/ThemeContext'
import type { MonthlyStat } from '../../../types/dashboard'
import { formatCurrency } from '../../../utils/formatters'

interface RevenueAreaChartProps {
  data: MonthlyStat[]
}

export function RevenueAreaChart({ data }: RevenueAreaChartProps) {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  const tickColor = isDark ? '#9ca3af' : '#6b7280'
  const gridColor = isDark ? '#2d2540' : '#e5e7eb'

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <XAxis dataKey="label" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
        <YAxis
          tick={{ fontSize: 11, fill: tickColor }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `$${Math.round(v / 1000)}k`}
          width={48}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: isDark ? '#1a1625' : '#fff',
            border: `1px solid ${isDark ? '#2d2540' : '#e5e7eb'}`,
            borderRadius: '10px',
            fontSize: 12,
          }}
          formatter={(value) => [formatCurrency(Number(value)), 'Revenue']}
        />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke="#8b5cf6"
          strokeWidth={2}
          fill="url(#revenueGrad)"
          dot={false}
          activeDot={{ r: 4, fill: '#8b5cf6' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
