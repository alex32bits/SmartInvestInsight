import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, TrendingUp, TrendingDown } from "lucide-react";
import { ScoreIndicator } from "./ScoreIndicator";
import { FundamentalsGrid } from "./FundamentalsGrid";
import { ReasonBadge } from "./ReasonBadge";
import { MiniStockChart } from "./MiniStockChart";
import { cn } from "@/lib/utils";

interface StockCardProps {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  score: number;
  reasons: { text: string; variant: "success" | "warning" | "default" }[];
  fundamentals: { label: string; value: string; trend?: "up" | "down" | "neutral"; isGood?: boolean }[];
  chartData: { value: number }[];
  isWatchlisted?: boolean;
  onWatchlistToggle?: () => void;
  onViewDetails?: () => void;
}

export function StockCard({
  ticker,
  name,
  price,
  change,
  changePercent,
  score,
  reasons,
  fundamentals,
  chartData,
  isWatchlisted = false,
  onWatchlistToggle,
  onViewDetails,
}: StockCardProps) {
  const isPositive = change >= 0;

  return (
    <Card className="hover-elevate transition-transform" data-testid={`card-stock-${ticker}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-4">
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="text-2xl font-bold font-mono" data-testid={`text-ticker-${ticker}`}>
              {ticker}
            </h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={onWatchlistToggle}
              className={cn("h-8 w-8", isWatchlisted && "text-chart-4")}
              data-testid={`button-watchlist-${ticker}`}
            >
              <Star className={cn("h-4 w-4", isWatchlisted && "fill-current")} />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground" data-testid={`text-name-${ticker}`}>
            {name}
          </p>
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-3xl font-semibold font-mono" data-testid={`text-price-${ticker}`}>
              ${price.toFixed(2)}
            </span>
            <span
              className={cn(
                "flex items-center gap-1 text-sm font-medium",
                isPositive ? "text-chart-1" : "text-chart-2"
              )}
              data-testid={`text-change-${ticker}`}
            >
              {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {isPositive ? "+" : ""}
              {change.toFixed(2)} ({isPositive ? "+" : ""}
              {changePercent.toFixed(2)}%)
            </span>
          </div>
        </div>
        <ScoreIndicator score={score} size="md" />
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
            Why Recommended
          </p>
          <div className="flex flex-wrap gap-2">
            {reasons.map((reason, idx) => (
              <ReasonBadge key={idx} reason={reason.text} variant={reason.variant} />
            ))}
          </div>
        </div>

        <FundamentalsGrid fundamentals={fundamentals} />

        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
            30-Day Trend
          </p>
          <MiniStockChart data={chartData} trend={isPositive ? "up" : "down"} className="h-16 w-full" />
        </div>

        <Button
          onClick={onViewDetails}
          variant="outline"
          className="w-full"
          data-testid={`button-view-details-${ticker}`}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
