import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export const Cart = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart = {}, restaurant = {}, menuItems = [] } = location.state || {};
  
  const [cartState, setCartState] = useState(cart);

  const updateQuantity = (itemId, newQty) => {
    if (newQty <= 0) {
      const newCart = { ...cartState };
      delete newCart[itemId];
      setCartState(newCart);
    } else {
      setCartState(prev => ({
        ...prev,
        [itemId]: newQty
      }));
    }
  };

  const cartItems = Object.entries(cartState).map(([itemId, quantity]) => {
    const item = menuItems.find(i => i.id === parseInt(itemId));
    return { ...item, quantity };
  }).filter(item => item.name);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * 0.1;
  const deliveryFee = 2.99;
  const taxes = (subtotal - discount) * 0.08;
  const total = subtotal - discount + deliveryFee + taxes;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="sticky top-0 z-50 bg-card border-b border-border">
          <div className="container mx-auto px-4 py-3 flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="font-semibold text-lg">Cart</h1>
          </div>
        </div>
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-muted-foreground">Your cart is empty</p>
          <Button onClick={() => navigate('/')} className="mt-4">
            Browse Restaurants
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-semibold text-lg">Cart</h1>
            <p className="text-sm text-muted-foreground">{restaurant.name}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <Card className="p-4 mb-6 border-border">
          <div className="space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-2 mb-1">
                    {item.isVeg !== undefined && (
                      <div className={`w-4 h-4 border-2 flex items-center justify-center flex-shrink-0 mt-1 ${item.isVeg ? 'border-accent' : 'border-destructive'}`}>
                        <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-accent' : 'bg-destructive'}`} />
                      </div>
                    )}
                    <h3 className="font-semibold text-foreground">{item.name}</h3>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-semibold text-foreground">
                      ${item.price.toFixed(2)}
                    </span>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="text-foreground hover:text-primary"
                        >
                          −
                        </button>
                        <span className="font-semibold min-w-[20px] text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="text-foreground hover:text-primary"
                        >
                          +
                        </button>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => updateQuantity(item.id, 0)}
                        className="h-8 w-8"
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-4 mb-6 border-border">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Tag className="w-4 h-4 text-accent" />
            Offers & Benefits
          </h3>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Welcome Offer (10%)</span>
            <span className="text-accent font-semibold">−${discount.toFixed(2)}</span>
          </div>
        </Card>

        <Card className="p-4 border-border">
          <h3 className="font-semibold text-foreground mb-4">Bill Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Item Total</span>
              <span className="text-foreground">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Discount</span>
              <span className="text-accent">−${discount.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Delivery Fee</span>
              <span className="text-foreground">${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Taxes & Charges</span>
              <span className="text-foreground">${taxes.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between text-base font-semibold">
              <span className="text-foreground">To Pay</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <Button 
            onClick={() => navigate('/tracking', { state: { total, restaurant } })}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base font-semibold"
          >
            Place Order • ${total.toFixed(2)}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
