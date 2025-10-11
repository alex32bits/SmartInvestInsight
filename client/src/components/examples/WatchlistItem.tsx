import { WatchlistItem } from "../WatchlistItem";

export default function WatchlistItemExample() {
  const chartData = Array.from({ length: 10 }, (_, i) => ({
    value: 150 + Math.random() * 20,
  }));

  return (
    <div className="p-8 max-w-sm space-y-2">
      <WatchlistItem
        ticker="AAPL"
        name="Apple Inc."
        price={178.45}
        changePercent={1.86}
        score={85}
        chartData={chartData}
        onRemove={() => console.log("Remove AAPL")}
        onClick={() => console.log("View AAPL")}
      />
      <WatchlistItem
        ticker="MSFT"
        name="Microsoft Corporation"
        price={412.33}
        changePercent={-0.45}
        score={78}
        chartData={chartData}
        onRemove={() => console.log("Remove MSFT")}
        onClick={() => console.log("View MSFT")}
      />
    </div>
  );
}
