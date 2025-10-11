import { FundamentalsGrid } from "../FundamentalsGrid";

export default function FundamentalsGridExample() {
  const fundamentals = [
    { label: "P/E Ratio", value: "12.5", trend: "down" as const, isGood: true },
    { label: "Market Cap", value: "$2.8T", trend: "up" as const, isGood: true },
    { label: "Debt/Equity", value: "0.85", trend: "down" as const, isGood: true },
    { label: "ROE", value: "24.3%", trend: "up" as const, isGood: true },
  ];

  return (
    <div className="p-8">
      <FundamentalsGrid fundamentals={fundamentals} />
    </div>
  );
}
