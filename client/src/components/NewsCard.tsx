import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface NewsCardProps {
  title: string;
  summary: string;
  ticker: string;
  company: string;
  time: string;
  image?: string;
  sentiment?: "positive" | "negative" | "neutral";
  onClick?: () => void;
}

export function NewsCard({
  title,
  summary,
  ticker,
  company,
  time,
  image,
  sentiment = "neutral",
  onClick,
}: NewsCardProps) {
  const sentimentColors = {
    positive: "bg-chart-1/10 text-chart-1 border-chart-1/20",
    negative: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    neutral: "bg-muted text-muted-foreground border-muted",
  };

  return (
    <Card
      className="hover-elevate transition-all cursor-pointer overflow-hidden"
      onClick={onClick}
      data-testid={`card-news-${ticker}`}
    >
      {image && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <Badge
            variant="outline"
            className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm font-mono font-bold"
          >
            {ticker}
          </Badge>
        </div>
      )}
      <CardContent className={cn("p-4", !image && "pt-6")}>
        {!image && (
          <Badge
            variant="outline"
            className="mb-3 font-mono font-bold"
          >
            {ticker}
          </Badge>
        )}
        <h3 className="text-lg font-semibold mb-2 line-clamp-2" data-testid={`text-news-title-${ticker}`}>
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2" data-testid={`text-news-summary-${ticker}`}>
          {summary}
        </p>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{time}</span>
          </div>
          <Badge variant="outline" className={cn("text-xs", sentimentColors[sentiment])}>
            <TrendingUp className="h-3 w-3 mr-1" />
            {sentiment}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
