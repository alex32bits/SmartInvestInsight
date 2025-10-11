import { useState } from "react";
import { StockCard } from "@/components/StockCard";
import { NewsCard } from "@/components/NewsCard";
import { MarketOverview } from "@/components/MarketOverview";
import { Button } from "@/components/ui/button";
import { TrendingUp, Star, Newspaper, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import heroImage from "@assets/stock_images/stock_market_trading_2617445a.jpg";
import newsImage1 from "@assets/stock_images/business_team_analyz_e8e9ef43.jpg";
import newsImage2 from "@assets/stock_images/modern_technology_in_cec8cd3d.jpg";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  
  // TODO: Remove mock functionality - replace with real data
  const [watchlist, setWatchlist] = useState<string[]>([]);

  const toggleWatchlist = (ticker: string) => {
    setWatchlist((prev) =>
      prev.includes(ticker) ? prev.filter((t) => t !== ticker) : [...prev, ticker]
    );
  };

  // TODO: Remove mock news data
  const newsItems = [
    {
      title: "NVIDIA Unveils Revolutionary AI Chip Architecture",
      summary: "Next-generation GPU promises 3x performance boost for AI workloads. Industry analysts predict significant impact on cloud computing and autonomous vehicles.",
      ticker: "NVDA",
      company: "NVIDIA Corporation",
      time: "2 hours ago",
      image: newsImage2,
      sentiment: "positive" as const,
    },
    {
      title: "Apple Expands Services Revenue with New Subscriptions",
      summary: "Tech giant reports record quarterly services revenue driven by App Store growth and new AI-powered features in upcoming iOS release.",
      ticker: "AAPL",
      company: "Apple Inc.",
      time: "5 hours ago",
      image: newsImage1,
      sentiment: "positive" as const,
    },
    {
      title: "Microsoft Cloud Platform Reaches New Milestone",
      summary: "Azure infrastructure expansion continues with major enterprise partnerships and breakthrough in quantum computing research.",
      ticker: "MSFT",
      company: "Microsoft Corporation",
      time: "8 hours ago",
      sentiment: "positive" as const,
    },
    {
      title: "Tesla Announces Gigafactory Expansion Plans",
      summary: "Electric vehicle maker plans three new production facilities to meet growing demand in Asian and European markets.",
      ticker: "TSLA",
      company: "Tesla Inc.",
      time: "12 hours ago",
      sentiment: "neutral" as const,
    },
  ];

  // TODO: Remove mock data
  const topStocks = [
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
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-[400px] overflow-hidden">
        <img
          src={heroImage}
          alt="Stock Market"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-4 px-6 max-w-3xl">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-5xl font-bold text-foreground" data-testid="text-hero-title">
              Smart Investment Analysis
            </h1>
            <p className="text-xl text-foreground/90" data-testid="text-hero-subtitle">
              AI-powered stock recommendations with explainable scoring, real-time data, and comprehensive market insights
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-12">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            Market Overview
          </h2>
          <MarketOverview />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Newspaper className="h-6 w-6 text-primary" />
              Latest Market News
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {newsItems.map((news, idx) => (
              <NewsCard
                key={idx}
                {...news}
                onClick={() => setLocation(`/stock/${news.ticker}`)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Star className="h-6 w-6 text-chart-4" />
            Top Investment Recommendations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {topStocks.map((stock) => (
              <StockCard
                key={stock.ticker}
                {...stock}
                isWatchlisted={watchlist.includes(stock.ticker)}
                onWatchlistToggle={() => toggleWatchlist(stock.ticker)}
                onViewDetails={() => setLocation(`/stock/${stock.ticker}`)}
              />
            ))}
          </div>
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
