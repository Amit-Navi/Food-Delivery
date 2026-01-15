import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CartSummary = ({ itemCount, total, onClick }) => {
  if (itemCount === 0) return null;
  
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <Button 
          onClick={onClick}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base font-semibold flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            <span>{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
          </div>
          <span>View Cart • ${total.toFixed(2)}</span>
        </Button>
      </div>
    </div>
  );
};
