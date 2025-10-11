import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface Fundamental {
  label: string;
  value: string;
  trend?: "up" | "down" | "neutral";
  isGood?: boolean;
}

interface FundamentalsGridProps {
  fundamentals: Fundamental[];
  className?: string;
}

export function FundamentalsGrid({ fundamentals, className }: FundamentalsGridProps) {
  const getTrendIcon = (trend?: "up" | "down" | "neutral") => {
    if (trend === "up") return <TrendingUp className="h-3 w-3" />;
    if (trend === "down") return <TrendingDown className="h-3 w-3" />;
    if (trend === "neutral") return <Minus className="h-3 w-3" />;
    return null;
  };

  const getTrendColor = (trend?: "up" | "down" | "neutral", isGood?: boolean) => {
    if (!trend) return "";
    if (isGood === undefined) {
      return trend === "up" ? "text-chart-1" : trend === "down" ? "text-chart-2" : "text-muted-foreground";
    }
    return isGood ? "text-chart-1" : "text-chart-2";
  };

  return (
    <div className={cn("grid grid-cols-2 gap-4", className)}>
      {fundamentals.map((item, idx) => (
        <div key={idx} className="space-y-1" data-testid={`fundamental-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {item.label}
          </p>
          <div className="flex items-center gap-2">
            <p className="text-lg font-semibold font-mono">{item.value}</p>
            {item.trend && (
              <span className={cn("flex items-center", getTrendColor(item.trend, item.isGood))}>
                {getTrendIcon(item.trend)}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
