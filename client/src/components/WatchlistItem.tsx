import { Button } from "@/components/ui/button";
import { X, TrendingUp, TrendingDown } from "lucide-react";
import { MiniStockChart } from "./MiniStockChart";
import { cn } from "@/lib/utils";

interface WatchlistItemProps {
  ticker: string;
  name: string;
  price: number;
  changePercent: number;
  score: number;
  chartData: { value: number }[];
  onRemove?: () => void;
  onClick?: () => void;
}

export function WatchlistItem({
  ticker,
  name,
  price,
  changePercent,
  score,
  chartData,
  onRemove,
  onClick,
}: WatchlistItemProps) {
  const isPositive = changePercent >= 0;

  return (
    <div
      className="group flex items-center gap-3 p-3 rounded-md hover-elevate transition-all cursor-pointer"
      onClick={onClick}
      data-testid={`watchlist-item-${ticker}`}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2 min-w-0">
            <h4 className="text-sm font-bold font-mono" data-testid={`text-watchlist-ticker-${ticker}`}>
              {ticker}
            </h4>
            <span className="text-xs text-muted-foreground truncate" data-testid={`text-watchlist-name-${ticker}`}>
              {name}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              onRemove?.();
            }}
            data-testid={`button-remove-watchlist-${ticker}`}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-base font-semibold font-mono" data-testid={`text-watchlist-price-${ticker}`}>
            ${price.toFixed(2)}
          </span>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "text-xs font-medium flex items-center gap-1",
                isPositive ? "text-chart-1" : "text-chart-2"
              )}
              data-testid={`text-watchlist-change-${ticker}`}
            >
              {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {isPositive ? "+" : ""}
              {changePercent.toFixed(2)}%
            </span>
            <span className="text-xs font-mono text-muted-foreground" data-testid={`text-watchlist-score-${ticker}`}>
              Score: {score}
            </span>
          </div>
        </div>
      </div>
      <MiniStockChart data={chartData} trend={isPositive ? "up" : "down"} className="h-12 w-20 flex-shrink-0" />
    </div>
  );
}
