import { ScoreIndicator } from "../ScoreIndicator";

export default function ScoreIndicatorExample() {
  return (
    <div className="flex items-center gap-8 p-8">
      <ScoreIndicator score={85} size="sm" />
      <ScoreIndicator score={65} size="md" />
      <ScoreIndicator score={32} size="lg" />
    </div>
  );
}
