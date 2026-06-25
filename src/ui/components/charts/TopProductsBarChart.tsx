import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { useTheme } from '../../../context/ThemeContext'
import { formatCurrency } from '../../../utils/formatters'

interface TopProductsBarChartProps {
  data: Array<{ name: string; revenue: number }>
}

const COLORS = ['#8b5cf6', '#a78bfa', '#c4b5fd', '#7c3aed', '#6d28d9']

export function TopProductsBarChart({ data }: TopProductsBarChartProps) {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'
  const tickColor = isDark ? '#9ca3af' : '#6b7280'
  const gridColor = isDark ? '#2d2540' : '#e5e7eb'

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
        <XAxis
          type="number"
          tick={{ fontSize: 11, fill: tickColor }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `$${Math.round(v / 1000)}k`}
        />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fontSize: 11, fill: tickColor }}
          axisLine={false}
          tickLine={false}
          width={100}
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
        <Bar dataKey="revenue" radius={[0, 4, 4, 0]}>
          {data.map((_entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
