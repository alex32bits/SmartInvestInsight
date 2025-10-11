import { StockCard } from "../StockCard";
import { useState } from "react";

export default function StockCardExample() {
  const [isWatchlisted, setIsWatchlisted] = useState(false);

  const chartData = Array.from({ length: 30 }, (_, i) => ({
    value: 150 + Math.random() * 20 + i * 0.5,
  }));

  return (
    <div className="p-8 max-w-md">
      <StockCard
        ticker="AAPL"
        name="Apple Inc."
        price={178.45}
        change={3.25}
        changePercent={1.86}
        score={85}
        reasons={[
          { text: "Strong ROE 24%", variant: "success" },
          { text: "Low P/E 12.5", variant: "success" },
          { text: "Positive Momentum", variant: "warning" },
        ]}
        fundamentals={[
          { label: "P/E Ratio", value: "12.5", trend: "down", isGood: true },
          { label: "Market Cap", value: "$2.8T", trend: "up", isGood: true },
          { label: "Debt/Equity", value: "0.85", trend: "down", isGood: true },
          { label: "ROE", value: "24.3%", trend: "up", isGood: true },
        ]}
        chartData={chartData}
        isWatchlisted={isWatchlisted}
        onWatchlistToggle={() => setIsWatchlisted(!isWatchlisted)}
        onViewDetails={() => console.log("View details for AAPL")}
      />
    </div>
  );
}
