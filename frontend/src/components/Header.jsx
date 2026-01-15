import { MapPin, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Header = ({ location, onLocationClick }) => {
  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-primary">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 4L4 10L16 16L28 10L16 4Z" fill="currentColor"/>
                <path d="M4 16L16 22L28 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M4 22L16 28L28 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Deliver to</span>
              <button
                onClick={onLocationClick}
                className="flex items-center gap-1 hover:text-primary transition-colors"
              >
                <MapPin className="w-4 h-4 text-primary" />
                <span className="font-semibold text-sm">{location}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm"
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
              <span className="text-sm font-semibold">U</span>
            </div>
          </Button>
        </div>
      </div>
    </header>
  );
};
