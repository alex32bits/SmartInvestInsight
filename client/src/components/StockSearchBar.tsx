import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface StockSearchBarProps {
  onSearch?: (query: string) => void;
  className?: string;
}

export function StockSearchBar({ onSearch, className }: StockSearchBarProps) {
  const [query, setQuery] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch?.(value);
  };

  return (
    <div className={cn("relative flex-1 max-w-md", className)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
      <Input
        type="search"
        placeholder="Search stocks by ticker or name..."
        value={query}
        onChange={handleChange}
        className="pl-9"
        data-testid="input-stock-search"
      />
    </div>
  );
}
