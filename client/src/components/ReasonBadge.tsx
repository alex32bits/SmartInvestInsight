import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReasonBadgeProps {
  reason: string;
  variant?: "success" | "warning" | "default";
  className?: string;
}

export function ReasonBadge({ reason, variant = "default", className }: ReasonBadgeProps) {
  const variantStyles = {
    success: "bg-chart-1/10 text-chart-1 border-chart-1/20",
    warning: "bg-chart-4/10 text-chart-4 border-chart-4/20",
    default: "bg-primary/10 text-primary border-primary/20",
  };

  return (
    <Badge
      variant="outline"
      className={cn("gap-1 font-medium", variantStyles[variant], className)}
      data-testid={`badge-reason-${reason.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CheckCircle2 className="h-3 w-3" />
      {reason}
    </Badge>
  );
}
