import { Search, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";

interface StockSearchBarProps {
  onSearch?: (query: string) => void;
  className?: string;
}

// TODO: Remove mock data - replace with real stock API
const mockStocks = [
  { ticker: "AAPL", name: "Apple Inc." },
  { ticker: "MSFT", name: "Microsoft Corporation" },
  { ticker: "GOOGL", name: "Alphabet Inc." },
  { ticker: "AMZN", name: "Amazon.com Inc." },
  { ticker: "NVDA", name: "NVIDIA Corporation" },
  { ticker: "TSLA", name: "Tesla Inc." },
  { ticker: "META", name: "Meta Platforms Inc." },
  { ticker: "BRK.B", name: "Berkshire Hathaway" },
  { ticker: "V", name: "Visa Inc." },
  { ticker: "JPM", name: "JPMorgan Chase & Co." },
];

export function StockSearchBar({ onSearch, className }: StockSearchBarProps) {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [, setLocation] = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredStocks = query.length > 0
    ? mockStocks.filter(
        (stock) =>
          stock.ticker.toLowerCase().includes(query.toLowerCase()) ||
          stock.name.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setShowSuggestions(value.length > 0);
    setSelectedIndex(-1);
    onSearch?.(value);
  };

  const handleSelect = (ticker: string) => {
    setQuery("");
    setShowSuggestions(false);
    setLocation(`/stock/${ticker}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || filteredStocks.length === 0) {
      if (e.key === "Enter" && query) {
        setShowSuggestions(false);
        onSearch?.(query);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < filteredStocks.length - 1 ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0 && filteredStocks[selectedIndex]) {
          handleSelect(filteredStocks[selectedIndex].ticker);
        } else if (filteredStocks.length > 0) {
          handleSelect(filteredStocks[0].ticker);
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={cn("relative flex-1 max-w-md", className)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
      <Input
        ref={inputRef}
        type="search"
        placeholder="Search stocks by ticker or name..."
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => query.length > 0 && setShowSuggestions(true)}
        className="pl-9"
        data-testid="input-stock-search"
      />
      
      {showSuggestions && filteredStocks.length > 0 && (
        <div
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-1 bg-popover border border-popover-border rounded-md shadow-lg overflow-hidden z-50"
          data-testid="dropdown-search-suggestions"
        >
          {filteredStocks.map((stock, index) => (
            <button
              key={stock.ticker}
              onClick={() => handleSelect(stock.ticker)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-left hover-elevate transition-colors",
                selectedIndex === index && "bg-accent"
              )}
              data-testid={`suggestion-${stock.ticker}`}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary/10">
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold font-mono">{stock.ticker}</p>
                <p className="text-xs text-muted-foreground truncate">{stock.name}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
