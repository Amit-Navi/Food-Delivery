import { Star, Clock, DollarSign } from 'lucide-react';
import { Card } from '@/components/ui/card';

export const RestaurantCard = ({ restaurant, onClick }) => {
  return (
    <Card 
      onClick={onClick}
      className="overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg border-border"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
        {restaurant.discount && (
          <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
            {restaurant.discount}% OFF
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-1">
          {restaurant.name}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
          {restaurant.cuisine}
        </p>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="font-semibold text-foreground">{restaurant.rating}</span>
          </div>
          
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{restaurant.deliveryTime} min</span>
          </div>
          
          <div className="flex items-center gap-1 text-muted-foreground">
            <DollarSign className="w-4 h-4" />
            <span>{restaurant.priceRange}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};
