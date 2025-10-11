import { MiniStockChart } from "../MiniStockChart";

export default function MiniStockChartExample() {
  const upData = [
    { value: 150 },
    { value: 155 },
    { value: 148 },
    { value: 160 },
    { value: 165 },
    { value: 162 },
    { value: 170 },
  ];

  const downData = [
    { value: 170 },
    { value: 165 },
    { value: 168 },
    { value: 160 },
    { value: 155 },
    { value: 158 },
    { value: 150 },
  ];

  return (
    <div className="flex gap-8 p-8">
      <MiniStockChart data={upData} trend="up" className="h-16 w-32" />
      <MiniStockChart data={downData} trend="down" className="h-16 w-32" />
    </div>
  );
}
