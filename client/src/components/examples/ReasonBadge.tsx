import { ReasonBadge } from "../ReasonBadge";

export default function ReasonBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2 p-8">
      <ReasonBadge reason="Strong ROE 24%" variant="success" />
      <ReasonBadge reason="Low P/E 12.5" variant="success" />
      <ReasonBadge reason="Positive Momentum" variant="warning" />
      <ReasonBadge reason="High Revenue Growth" variant="default" />
    </div>
  );
}
