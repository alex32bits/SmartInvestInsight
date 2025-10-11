import { cn } from "@/lib/utils";

interface ScoreIndicatorProps {
  score: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ScoreIndicator({ score, size = "md", className }: ScoreIndicatorProps) {
  const getColor = (score: number) => {
    if (score >= 71) return "text-chart-1";
    if (score >= 41) return "text-chart-4";
    return "text-chart-2";
  };

  const getStrokeColor = (score: number) => {
    if (score >= 71) return "hsl(var(--chart-1))";
    if (score >= 41) return "hsl(var(--chart-4))";
    return "hsl(var(--chart-2))";
  };

  const sizes = {
    sm: { width: 60, height: 60, strokeWidth: 4, fontSize: "text-lg" },
    md: { width: 80, height: 80, strokeWidth: 6, fontSize: "text-2xl" },
    lg: { width: 120, height: 120, strokeWidth: 8, fontSize: "text-4xl" },
  };

  const { width, height, strokeWidth, fontSize } = sizes[size];
  const radius = (width - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg width={width} height={height} className="transform -rotate-90">
        <circle
          cx={width / 2}
          cy={height / 2}
          r={radius}
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={width / 2}
          cy={height / 2}
          r={radius}
          stroke={getStrokeColor(score)}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className={cn("absolute inset-0 flex items-center justify-center", fontSize, "font-bold font-mono", getColor(score))}>
        {score}
      </div>
    </div>
  );
}
