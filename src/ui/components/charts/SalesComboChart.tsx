import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { useTheme } from '../../../context/ThemeContext'
import type { MonthlyStat } from '../../../types/dashboard'
import { formatCurrency } from '../../../utils/formatters'

interface SalesComboChartProps {
  data: MonthlyStat[]
}

export function SalesComboChart({ data }: SalesComboChartProps) {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'
  const tickColor = isDark ? '#9ca3af' : '#6b7280'
  const gridColor = isDark ? '#2d2540' : '#e5e7eb'

  return (
    <ResponsiveContainer width="100%" height={260}>
      <ComposedChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <XAxis dataKey="label" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
        <YAxis
          yAxisId="left"
          tick={{ fontSize: 11, fill: tickColor }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `$${Math.round(v / 1000)}k`}
          width={48}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          tick={{ fontSize: 11, fill: tickColor }}
          axisLine={false}
          tickLine={false}
          width={40}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: isDark ? '#1a1625' : '#fff',
            border: `1px solid ${isDark ? '#2d2540' : '#e5e7eb'}`,
            borderRadius: '10px',
            fontSize: 12,
          }}
          formatter={(value, name) => {
            if (name === 'revenue') return [formatCurrency(Number(value)), 'Revenue']
            return [Number(value), 'Orders']
          }}
        />
        <Legend
          wrapperStyle={{ fontSize: 12, color: tickColor }}
          formatter={(value) => value === 'revenue' ? 'Revenue' : 'Orders'}
        />
        <Bar yAxisId="left" dataKey="revenue" fill="#8b5cf6" radius={[4, 4, 0, 0]} opacity={0.85} />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="orders"
          stroke="#f59e0b"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
