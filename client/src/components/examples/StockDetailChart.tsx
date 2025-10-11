import { StockDetailChart } from "../StockDetailChart";

export default function StockDetailChartExample() {
  const chartData = Array.from({ length: 30 }, (_, i) => ({
    date: `${i + 1}`,
    price: 150 + Math.random() * 30,
    volume: Math.floor(Math.random() * 10000000) + 5000000,
  }));

  return (
    <div className="p-8">
      <StockDetailChart data={chartData} ticker="AAPL" />
    </div>
  );
}
