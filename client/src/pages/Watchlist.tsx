import { Button } from "@/components/ui/button";
import { ArrowLeft, Star } from "lucide-react";
import { useLocation } from "wouter";
import { WatchlistItem } from "@/components/WatchlistItem";
import { useState } from "react";

export default function Watchlist() {
  const [, setLocation] = useLocation();

  // TODO: Remove mock data - use real watchlist data
  const [watchlistStocks, setWatchlistStocks] = useState([
    {
      ticker: "AAPL",
      name: "Apple Inc.",
      price: 178.45,
      changePercent: 1.86,
      score: 85,
      chartData: Array.from({ length: 10 }, () => ({ value: 150 + Math.random() * 30 })),
    },
    {
      ticker: "MSFT",
      name: "Microsoft Corporation",
      price: 412.33,
      changePercent: -0.45,
      score: 78,
      chartData: Array.from({ length: 10 }, () => ({ value: 400 + Math.random() * 25 })),
    },
    {
      ticker: "NVDA",
      name: "NVIDIA Corporation",
      price: 875.28,
      changePercent: 1.44,
      score: 92,
      chartData: Array.from({ length: 10 }, () => ({ value: 850 + Math.random() * 50 })),
    },
  ]);

  const removeFromWatchlist = (ticker: string) => {
    setWatchlistStocks((prev) => prev.filter((stock) => stock.ticker !== ticker));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            data-testid="button-back-to-dashboard"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Star className="h-8 w-8 text-chart-4 fill-current" />
              <h1 className="text-4xl font-bold" data-testid="text-watchlist-title">
                My Watchlist
              </h1>
            </div>
            <p className="text-muted-foreground" data-testid="text-watchlist-subtitle">
              Track your favorite stocks and investment opportunities
            </p>
          </div>
        </div>

        {watchlistStocks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 space-y-4">
            <Star className="h-16 w-16 text-muted-foreground" />
            <h3 className="text-xl font-semibold" data-testid="text-empty-watchlist">
              Your watchlist is empty
            </h3>
            <p className="text-muted-foreground text-center max-w-md">
              Start adding stocks to your watchlist from the dashboard to track them here
            </p>
            <Button onClick={() => setLocation("/")} data-testid="button-browse-stocks">
              Browse Stocks
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            {watchlistStocks.map((stock) => (
              <WatchlistItem
                key={stock.ticker}
                {...stock}
                onRemove={() => removeFromWatchlist(stock.ticker)}
                onClick={() => setLocation(`/stock/${stock.ticker}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
