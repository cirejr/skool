import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { formatPrice } from "@/lib/format"

type FormationChartEntry = {
  title: string
  registrations: number
  revenue: number
}

export function FormationChart({ data }: { data: FormationChartEntry[] }) {
  const chartData = data.slice(0, 6).map((entry) => ({
    ...entry,
    label: entry.title.length > 18 ? `${entry.title.slice(0, 18)}…` : entry.title,
  }))

  return (
    <div className="h-64 w-full" aria-label="Inscriptions par formation">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 8, right: 4, bottom: 0, left: -24 }}>
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tickMargin={8}
            interval={0}
            tick={{ fontSize: 11 }}
          />
          <YAxis allowDecimals={false} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: "hsl(var(--muted))" }}
            contentStyle={{
              borderRadius: "0.5rem",
              borderColor: "hsl(var(--border))",
              background: "hsl(var(--popover))",
              color: "hsl(var(--popover-foreground))",
            }}
            formatter={(value, _name, item) => [
              `${value ?? 0} inscription(s) · ${formatPrice(Number(item.payload.revenue))}`,
              item.payload.title,
            ]}
          />
          <Bar dataKey="registrations" radius={[5, 5, 0, 0]}>
            {chartData.map((entry) => (
              <Cell key={entry.title} fill="hsl(var(--primary))" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
