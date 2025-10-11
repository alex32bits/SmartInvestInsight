import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Star } from "lucide-react";
import { ScoreIndicator } from "@/components/ScoreIndicator";
import { FundamentalsGrid } from "@/components/FundamentalsGrid";
import { ReasonBadge } from "@/components/ReasonBadge";
import { StockDetailChart } from "@/components/StockDetailChart";
import { useState } from "react";
import { generateStockData } from "@/data/stockDataGenerator";
import { stockDatabase } from "@/data/stocks";

export default function StockDetail() {
  const [, params] = useRoute("/stock/:ticker");
  const [, setLocation] = useLocation();
  const [isWatchlisted, setIsWatchlisted] = useState(false);

  const ticker = params?.ticker || "AAPL";
  
  // Find stock info from database
  const stockInfo = stockDatabase.find(s => s.ticker === ticker);
  const stockData = generateStockData(ticker);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-4xl font-bold font-mono" data-testid="text-stock-ticker">
              {ticker}
            </h1>
            <p className="text-muted-foreground" data-testid="text-stock-name">
              {stockInfo?.name || `${ticker} Corporation`}
            </p>
          </div>
          <Button
            variant={isWatchlisted ? "default" : "outline"}
            onClick={() => setIsWatchlisted(!isWatchlisted)}
            data-testid="button-watchlist-toggle"
          >
            <Star className={isWatchlisted ? "h-4 w-4 mr-2 fill-current" : "h-4 w-4 mr-2"} />
            {isWatchlisted ? "In Watchlist" : "Add to Watchlist"}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <StockDetailChart data={stockData.detailChartData} ticker={ticker} />

            <Card>
              <CardHeader>
                <CardTitle>Company Fundamentals</CardTitle>
              </CardHeader>
              <CardContent>
                <FundamentalsGrid fundamentals={stockData.fundamentals} />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Investment Score</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-4">
                <ScoreIndicator score={stockData.score} size="lg" />
                <p className="text-sm text-center text-muted-foreground">
                  Based on fundamentals, technical indicators, and market momentum
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Why Recommended</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  {stockData.reasons.map((reason, idx) => (
                    <ReasonBadge key={idx} reason={reason.text} variant={reason.variant} />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Current Price</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-4xl font-bold font-mono" data-testid="text-detail-price">
                    ${stockData.price.toFixed(2)}
                  </p>
                  <p
                    className={
                      stockData.change >= 0
                        ? "text-chart-1 font-medium"
                        : "text-chart-2 font-medium"
                    }
                    data-testid="text-detail-change"
                  >
                    {stockData.change >= 0 ? "+" : ""}
                    {stockData.change.toFixed(2)} ({stockData.change >= 0 ? "+" : ""}
                    {stockData.changePercent.toFixed(2)}%)
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
