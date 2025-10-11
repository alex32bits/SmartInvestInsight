// TODO: Remove mock data generator - replace with real API
export function generateStockData(ticker: string) {
  const seed = ticker.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const random = (min: number, max: number, index: number = 0) => {
    const x = Math.sin(seed + index) * 10000;
    return min + ((x - Math.floor(x)) * (max - min));
  };

  const basePrice = random(50, 1000);
  const change = random(-20, 20, 1);
  const changePercent = (change / basePrice) * 100;
  
  const pe = random(8, 80, 2);
  const marketCapBillions = random(100, 3000, 3);
  const debtEquity = random(0.1, 1.5, 4);
  const roe = random(5, 90, 5);
  const revenue = random(50, 500, 6);
  const eps = random(1, 15, 7);
  const dividend = random(0, 3, 8);
  const beta = random(0.5, 2, 9);

  const score = Math.min(100, Math.max(20, 
    50 + 
    (pe < 25 ? 15 : -10) + 
    (roe > 20 ? 15 : -5) + 
    (debtEquity < 0.8 ? 10 : -5) + 
    (changePercent > 0 ? 10 : -5)
  ));

  const reasons = [];
  if (roe > 20) reasons.push({ text: `Strong ROE ${roe.toFixed(1)}%`, variant: "success" as const });
  if (pe < 25) reasons.push({ text: `Attractive P/E ${pe.toFixed(1)}`, variant: "success" as const });
  if (changePercent > 0) reasons.push({ text: "Positive Momentum", variant: "warning" as const });
  if (debtEquity < 0.8) reasons.push({ text: "Low Debt Levels", variant: "success" as const });
  if (marketCapBillions > 1000) reasons.push({ text: "Large Cap Stability", variant: "default" as const });
  if (revenue > 200) reasons.push({ text: "High Revenue Growth", variant: "success" as const });

  const formatMarketCap = (billions: number) => {
    if (billions >= 1000) return `$${(billions / 1000).toFixed(1)}T`;
    return `$${billions.toFixed(0)}B`;
  };

  return {
    price: basePrice,
    change,
    changePercent,
    score: Math.round(score),
    reasons: reasons.slice(0, 4),
    fundamentals: [
      { 
        label: "P/E Ratio", 
        value: pe.toFixed(1), 
        trend: pe < 25 ? "down" as const : "up" as const, 
        isGood: pe < 25 
      },
      { 
        label: "Market Cap", 
        value: formatMarketCap(marketCapBillions), 
        trend: changePercent > 0 ? "up" as const : "down" as const, 
        isGood: true 
      },
      { 
        label: "Debt/Equity", 
        value: debtEquity.toFixed(2), 
        trend: debtEquity < 0.8 ? "down" as const : "neutral" as const, 
        isGood: debtEquity < 0.8 
      },
      { 
        label: "ROE", 
        value: `${roe.toFixed(1)}%`, 
        trend: roe > 20 ? "up" as const : "down" as const, 
        isGood: roe > 20 
      },
      { 
        label: "Revenue", 
        value: `$${revenue.toFixed(1)}B`, 
        trend: revenue > 200 ? "up" as const : "neutral" as const, 
        isGood: revenue > 100 
      },
      { 
        label: "EPS", 
        value: `$${eps.toFixed(2)}`, 
        trend: eps > 5 ? "up" as const : "neutral" as const, 
        isGood: eps > 3 
      },
      { 
        label: "Dividend Yield", 
        value: `${dividend.toFixed(2)}%`, 
        trend: "neutral" as const 
      },
      { 
        label: "Beta", 
        value: beta.toFixed(2), 
        trend: "neutral" as const 
      },
    ],
    chartData: Array.from({ length: 30 }, (_, i) => ({ 
      value: basePrice - 20 + random(0, 40, i + 10) + (changePercent > 0 ? i * 0.3 : -i * 0.2)
    })),
    detailChartData: Array.from({ length: 30 }, (_, i) => ({
      date: `Day ${i + 1}`,
      price: basePrice - 20 + random(0, 40, i + 10) + (changePercent > 0 ? i * 0.3 : -i * 0.2),
      volume: Math.floor(random(5000000, 50000000, i + 50)),
    })),
  };
}
