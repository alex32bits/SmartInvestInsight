import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

interface MarketStat {
  label: string;
  value: string;
  change: number;
  changePercent: number;
}

export function MarketOverview() {
  // TODO: Remove mock data - fetch real market data
  const marketStats: MarketStat[] = [
    { label: "S&P 500", value: "4,783.45", change: 45.23, changePercent: 0.95 },
    { label: "Dow Jones", value: "37,545.33", change: -125.67, changePercent: -0.33 },
    { label: "NASDAQ", value: "15,011.35", change: 98.76, changePercent: 0.66 },
    { label: "Russell 2000", value: "2,045.21", change: 12.34, changePercent: 0.61 },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {marketStats.map((stat, idx) => {
        const isPositive = stat.change >= 0;
        return (
          <Card key={idx} data-testid={`card-market-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="h-4 w-4 text-muted-foreground" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
              <p className="text-2xl font-bold font-mono mb-1" data-testid={`text-market-value-${idx}`}>
                {stat.value}
              </p>
              <div className={cn(
                "flex items-center gap-1 text-sm font-medium",
                isPositive ? "text-chart-1" : "text-chart-2"
              )}>
                {isPositive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                <span data-testid={`text-market-change-${idx}`}>
                  {isPositive ? "+" : ""}{stat.change.toFixed(2)} ({isPositive ? "+" : ""}{stat.changePercent.toFixed(2)}%)
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
