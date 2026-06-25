import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useTheme } from '../../../context/ThemeContext'

interface SimpleLineChartProps {
  data: Array<Record<string, unknown>>
  dataKey: string
  color?: string
  height?: number
  formatter?: (value: number) => string
  label?: string
}

export function SimpleLineChart({
  data,
  dataKey,
  color = '#8b5cf6',
  height = 200,
  formatter,
  label,
}: SimpleLineChartProps) {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'
  const tickColor = isDark ? '#9ca3af' : '#6b7280'
  const gridColor = isDark ? '#2d2540' : '#e5e7eb'

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <XAxis dataKey="label" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} width={40} />
        <Tooltip
          contentStyle={{
            backgroundColor: isDark ? '#1a1625' : '#fff',
            border: `1px solid ${isDark ? '#2d2540' : '#e5e7eb'}`,
            borderRadius: '10px',
            fontSize: 12,
          }}
          formatter={(value) => [formatter ? formatter(Number(value)) : Number(value), label ?? dataKey]}
        />
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: color }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
