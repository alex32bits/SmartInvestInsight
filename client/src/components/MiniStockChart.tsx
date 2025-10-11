import { Line, LineChart, ResponsiveContainer } from "recharts";

interface MiniStockChartProps {
  data: { value: number }[];
  trend: "up" | "down";
  className?: string;
}

export function MiniStockChart({ data, trend, className }: MiniStockChartProps) {
  const color = trend === "up" ? "hsl(var(--chart-1))" : "hsl(var(--chart-2))";

  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
