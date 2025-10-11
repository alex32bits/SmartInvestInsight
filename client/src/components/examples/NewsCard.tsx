import { NewsCard } from "../NewsCard";
import heroImage from "@assets/stock_images/business_team_analyz_e8e9ef43.jpg";

export default function NewsCardExample() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
      <NewsCard
        title="NVIDIA Announces Next-Gen AI Chips"
        summary="Company unveils groundbreaking GPU architecture expected to revolutionize AI processing capabilities"
        ticker="NVDA"
        company="NVIDIA Corporation"
        time="2 hours ago"
        image={heroImage}
        sentiment="positive"
        onClick={() => console.log("View NVDA news")}
      />
      <NewsCard
        title="Apple Expands Services Revenue"
        summary="Tech giant reports record quarterly services revenue driven by App Store and subscription growth"
        ticker="AAPL"
        company="Apple Inc."
        time="5 hours ago"
        sentiment="positive"
        onClick={() => console.log("View AAPL news")}
      />
    </div>
  );
}
