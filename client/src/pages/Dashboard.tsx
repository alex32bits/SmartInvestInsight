import { useState } from "react";
import { StockCard } from "@/components/StockCard";
import { NewsCard } from "@/components/NewsCard";
import { MarketOverview } from "@/components/MarketOverview";
import { Button } from "@/components/ui/button";
import { TrendingUp, Star, Newspaper, Sparkles, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";
import { generateStockData } from "@/data/stockDataGenerator";
import { stockDatabase } from "@/data/stocks";
import heroImage from "@assets/stock_images/stock_market_trading_2617445a.jpg";
import newsImage1 from "@assets/stock_images/business_team_analyz_e8e9ef43.jpg";
import newsImage2 from "@assets/stock_images/modern_technology_in_cec8cd3d.jpg";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [showAllNews, setShowAllNews] = useState(false);
  const [showAllStocks, setShowAllStocks] = useState(false);
  
  // TODO: Remove mock functionality - replace with real data
  const [watchlist, setWatchlist] = useState<string[]>([]);

  const toggleWatchlist = (ticker: string) => {
    setWatchlist((prev) =>
      prev.includes(ticker) ? prev.filter((t) => t !== ticker) : [...prev, ticker]
    );
  };

  // TODO: Remove mock news data
  const allNewsItems = [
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
    {
      title: "Amazon Web Services Launches New AI Tools",
      summary: "Cloud computing division introduces machine learning capabilities for enterprise customers.",
      ticker: "AMZN",
      company: "Amazon.com Inc.",
      time: "1 day ago",
      sentiment: "positive" as const,
    },
    {
      title: "Meta Platforms Unveils VR Headset Upgrade",
      summary: "New Quest headset features improved graphics and mixed reality capabilities for business applications.",
      ticker: "META",
      company: "Meta Platforms Inc.",
      time: "1 day ago",
      sentiment: "positive" as const,
    },
  ];

  const newsItems = showAllNews ? allNewsItems : allNewsItems.slice(0, 4);

  // Generate unique data for top stocks
  const topStockTickers = ["NVDA", "AAPL", "MSFT", "GOOGL", "AMZN", "TSLA", "META", "JPM", "V", "JNJ"];
  const displayStockTickers = showAllStocks ? topStockTickers : topStockTickers.slice(0, 3);
  
  const topStocks = displayStockTickers.map(ticker => {
    const stockInfo = stockDatabase.find(s => s.ticker === ticker);
    const data = generateStockData(ticker);
    
    return {
      ticker,
      name: stockInfo?.name || `${ticker} Corporation`,
      ...data,
    };
  });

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
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              Market Overview
            </h2>
            <Button variant="outline" size="sm" data-testid="button-more-market-data">
              View All Indices
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
          <MarketOverview />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Newspaper className="h-6 w-6 text-primary" />
              Latest Market News
            </h2>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowAllNews(!showAllNews)}
              data-testid="button-more-news"
            >
              {showAllNews ? "Show Less" : "View All News"}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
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
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Star className="h-6 w-6 text-chart-4" />
              Top Investment Recommendations
            </h2>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowAllStocks(!showAllStocks)}
              data-testid="button-more-stocks"
            >
              {showAllStocks ? "Show Top 3" : "View All Recommendations"}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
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
