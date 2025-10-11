import { StockSearchBar } from "../StockSearchBar";

export default function StockSearchBarExample() {
  return (
    <div className="p-8 space-y-4">
      <p className="text-sm text-muted-foreground">Type to see autocomplete suggestions. Press Enter or click a suggestion to view stock details.</p>
      <StockSearchBar onSearch={(q) => console.log("Search:", q)} />
    </div>
  );
}
