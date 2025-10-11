import { StockSearchBar } from "../StockSearchBar";

export default function StockSearchBarExample() {
  return (
    <div className="p-8">
      <StockSearchBar onSearch={(q) => console.log("Search:", q)} />
    </div>
  );
}
