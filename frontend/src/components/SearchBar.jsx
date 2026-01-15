import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export const SearchBar = ({ value, onChange, placeholder = "Search for restaurants or dishes" }) => {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      <Input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-11 h-12 bg-card border-border focus-visible:ring-primary"
      />
    </div>
  );
};
