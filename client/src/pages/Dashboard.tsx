import { useState } from "react";
import { StockCard } from "@/components/StockCard";
import { Button } from "@/components/ui/button";
import { TrendingUp, Star } from "lucide-react";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  
  // TODO: Remove mock functionality - replace with real data
  const [watchlist, setWatchlist] = useState<string[]>([]);

  const toggleWatchlist = (ticker: string) => {
    setWatchlist((prev) =>
      prev.includes(ticker) ? prev.filter((t) => t !== ticker) : [...prev, ticker]
    );
  };

  // TODO: Remove mock data
  const mockStocks = [
    {
      ticker: "AAPL",
      name: "Apple Inc.",
      price: 178.45,
      change: 3.25,
      changePercent: 1.86,
      score: 85,
      reasons: [
        { text: "Strong ROE 24%", variant: "success" as const },
        { text: "Low P/E 12.5", variant: "success" as const },
        { text: "Positive Momentum", variant: "warning" as const },
      ],
      fundamentals: [
        { label: "P/E Ratio", value: "12.5", trend: "down" as const, isGood: true },
        { label: "Market Cap", value: "$2.8T", trend: "up" as const, isGood: true },
        { label: "Debt/Equity", value: "0.85", trend: "down" as const, isGood: true },
        { label: "ROE", value: "24.3%", trend: "up" as const, isGood: true },
      ],
      chartData: Array.from({ length: 30 }, (_, i) => ({ value: 150 + Math.random() * 20 + i * 0.5 })),
    },
    {
      ticker: "MSFT",
      name: "Microsoft Corporation",
      price: 412.33,
      change: -1.87,
      changePercent: -0.45,
      score: 78,
      reasons: [
        { text: "High Revenue Growth", variant: "success" as const },
        { text: "Strong Cash Flow", variant: "success" as const },
        { text: "Market Leader", variant: "default" as const },
      ],
      fundamentals: [
        { label: "P/E Ratio", value: "35.2", trend: "up" as const, isGood: false },
        { label: "Market Cap", value: "$3.1T", trend: "up" as const, isGood: true },
        { label: "Debt/Equity", value: "0.45", trend: "neutral" as const, isGood: true },
        { label: "ROE", value: "42.1%", trend: "up" as const, isGood: true },
      ],
      chartData: Array.from({ length: 30 }, (_, i) => ({ value: 400 + Math.random() * 25 - i * 0.3 })),
    },
    {
      ticker: "NVDA",
      name: "NVIDIA Corporation",
      price: 875.28,
      change: 12.45,
      changePercent: 1.44,
      score: 92,
      reasons: [
        { text: "AI Leadership", variant: "success" as const },
        { text: "Record Revenue", variant: "success" as const },
        { text: "Strong Momentum", variant: "warning" as const },
      ],
      fundamentals: [
        { label: "P/E Ratio", value: "45.8", trend: "up" as const, isGood: false },
        { label: "Market Cap", value: "$2.2T", trend: "up" as const, isGood: true },
        { label: "Debt/Equity", value: "0.21", trend: "down" as const, isGood: true },
        { label: "ROE", value: "88.5%", trend: "up" as const, isGood: true },
      ],
      chartData: Array.from({ length: 30 }, (_, i) => ({ value: 800 + Math.random() * 40 + i * 2 })),
    },
    {
      ticker: "GOOGL",
      name: "Alphabet Inc.",
      price: 141.80,
      change: 2.15,
      changePercent: 1.54,
      score: 72,
      reasons: [
        { text: "Undervalued P/E", variant: "success" as const },
        { text: "Cloud Growth", variant: "warning" as const },
        { text: "Ad Recovery", variant: "default" as const },
      ],
      fundamentals: [
        { label: "P/E Ratio", value: "24.3", trend: "neutral" as const, isGood: true },
        { label: "Market Cap", value: "$1.8T", trend: "up" as const, isGood: true },
        { label: "Debt/Equity", value: "0.12", trend: "down" as const, isGood: true },
        { label: "ROE", value: "28.7%", trend: "up" as const, isGood: true },
      ],
      chartData: Array.from({ length: 30 }, (_, i) => ({ value: 135 + Math.random() * 15 + i * 0.2 })),
    },
    {
      ticker: "AMZN",
      name: "Amazon.com Inc.",
      price: 178.25,
      change: -0.95,
      changePercent: -0.53,
      score: 68,
      reasons: [
        { text: "AWS Dominance", variant: "success" as const },
        { text: "E-commerce Leader", variant: "default" as const },
        { text: "Innovation Focus", variant: "warning" as const },
      ],
      fundamentals: [
        { label: "P/E Ratio", value: "52.1", trend: "up" as const, isGood: false },
        { label: "Market Cap", value: "$1.9T", trend: "neutral" as const, isGood: true },
        { label: "Debt/Equity", value: "0.68", trend: "neutral" as const, isGood: true },
        { label: "ROE", value: "15.4%", trend: "up" as const, isGood: true },
      ],
      chartData: Array.from({ length: 30 }, (_, i) => ({ value: 175 + Math.random() * 12 - i * 0.1 })),
    },
    {
      ticker: "TSLA",
      name: "Tesla Inc.",
      price: 242.84,
      change: 5.67,
      changePercent: 2.39,
      score: 58,
      reasons: [
        { text: "EV Market Leader", variant: "warning" as const },
        { text: "High Volatility", variant: "default" as const },
        { text: "Innovation Premium", variant: "warning" as const },
      ],
      fundamentals: [
        { label: "P/E Ratio", value: "68.4", trend: "up" as const, isGood: false },
        { label: "Market Cap", value: "$771B", trend: "up" as const, isGood: true },
        { label: "Debt/Equity", value: "0.15", trend: "down" as const, isGood: true },
        { label: "ROE", value: "22.8%", trend: "down" as const, isGood: false },
      ],
      chartData: Array.from({ length: 30 }, (_, i) => ({ value: 220 + Math.random() * 30 + i * 0.5 })),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold" data-testid="text-dashboard-title">
              Top Investment Recommendations
            </h1>
          </div>
          <p className="text-muted-foreground" data-testid="text-dashboard-subtitle">
            AI-powered stock analysis with explainable scoring
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockStocks.map((stock) => (
            <StockCard
              key={stock.ticker}
              {...stock}
              isWatchlisted={watchlist.includes(stock.ticker)}
              onWatchlistToggle={() => toggleWatchlist(stock.ticker)}
              onViewDetails={() => setLocation(`/stock/${stock.ticker}`)}
            />
          ))}
        </div>

        {watchlist.length > 0 && (
          <div className="flex items-center justify-center pt-4">
            <Button onClick={() => setLocation("/watchlist")} data-testid="button-view-watchlist">
              <Star className="h-4 w-4 mr-2" />
              View Watchlist ({watchlist.length})
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
