import { Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export const MenuItem = ({ item, quantity = 0, onAdd, onRemove }) => {
  return (
    <Card className="flex gap-4 p-4 border-border">
      <div className="flex-1">
        <div className="flex items-start gap-2 mb-2">
          <h4 className="font-semibold text-foreground flex-1">{item.name}</h4>
          {item.isVeg !== undefined && (
            <div className={`w-4 h-4 border-2 flex items-center justify-center ${item.isVeg ? 'border-accent' : 'border-destructive'}`}>
              <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-accent' : 'bg-destructive'}`} />
            </div>
          )}
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-foreground">
            ${item.price.toFixed(2)}
          </span>
          
          {quantity === 0 ? (
            <Button 
              onClick={onAdd}
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <Button 
                onClick={onRemove}
                size="icon"
                variant="outline"
                className="h-8 w-8"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="font-semibold min-w-[20px] text-center">{quantity}</span>
              <Button 
                onClick={onAdd}
                size="icon"
                className="h-8 w-8 bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
      
      {item.image && (
        <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      )}
    </Card>
  );
};
