import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MenuItem } from '@/components/MenuItem';
import { CartSummary } from '@/components/CartSummary';
import { mockRestaurants, mockMenuItems } from '@/data/mockData';

export const Restaurant = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = mockRestaurants.find(r => r.id === parseInt(id));
  const menuItems = mockMenuItems[parseInt(id)] || [];
  
  const [cart, setCart] = useState({});
  const [vegOnly, setVegOnly] = useState(false);

  const filteredItems = vegOnly 
    ? menuItems.filter(item => item.isVeg) 
    : menuItems;

  const addToCart = (itemId) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const removeFromCart = (itemId) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[itemId] > 1) {
        newCart[itemId]--;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const cartItemCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [itemId, qty]) => {
    const item = menuItems.find(i => i.id === parseInt(itemId));
    return sum + (item?.price || 0) * qty;
  }, 0);

  if (!restaurant) {
    return <div>Restaurant not found</div>;
  }

  const groupedItems = filteredItems.reduce((acc, item) => {
    const category = item.category || 'Other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-semibold text-lg text-foreground">{restaurant.name}</h1>
            <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
          </div>
        </div>
      </div>

      <div className="relative h-48 bg-muted">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 -mt-6 relative z-10">
        <div className="bg-card rounded-xl p-4 shadow-lg border border-border mb-6">
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="font-semibold">{restaurant.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{restaurant.deliveryTime} min</span>
            </div>
            <div className="text-muted-foreground">
              {restaurant.priceRange} • {restaurant.cuisine.split(',')[0]}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Menu</h2>
          <Button
            variant={vegOnly ? "default" : "outline"}
            size="sm"
            onClick={() => setVegOnly(!vegOnly)}
            className={vegOnly ? "bg-accent hover:bg-accent/90" : ""}
          >
            <Leaf className="w-4 h-4 mr-2" />
            Veg Only
          </Button>
        </div>

        <div className="space-y-6">
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border">
                {category}
              </h3>
              <div className="space-y-3">
                {items.map(item => (
                  <MenuItem
                    key={item.id}
                    item={item}
                    quantity={cart[item.id] || 0}
                    onAdd={() => addToCart(item.id)}
                    onRemove={() => removeFromCart(item.id)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <CartSummary 
        itemCount={cartItemCount}
        total={cartTotal}
        onClick={() => navigate('/cart', { state: { cart, restaurant, menuItems } })}
      />
    </div>
  );
};

export default Restaurant;
