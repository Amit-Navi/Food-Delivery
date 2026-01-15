import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, Package, Truck, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const orderSteps = [
  { id: 1, label: 'Order Placed', icon: CheckCircle2, time: 'Just now' },
  { id: 2, label: 'Preparing', icon: Package, time: '5-10 min' },
  { id: 3, label: 'Out for Delivery', icon: Truck, time: '15-20 min' },
  { id: 4, label: 'Delivered', icon: Home, time: '25-30 min' },
];

export const Tracking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { total = 0, restaurant = {} } = location.state || {};
  
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < 4) return prev + 1;
        return prev;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-accent text-accent-foreground py-12 px-4 text-center">
        <CheckCircle2 className="w-16 h-16 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Order Confirmed!</h1>
        <p className="text-accent-foreground/80">
          Your order from {restaurant.name || 'the restaurant'} has been placed
        </p>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Card className="p-6 mb-6 border-border">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-lg text-foreground">Order Status</h2>
              <p className="text-sm text-muted-foreground">Track your order in real-time</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Total Paid</p>
              <p className="text-xl font-bold text-primary">${total.toFixed(2)}</p>
            </div>
          </div>

          <div className="relative">
            {orderSteps.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = index < currentStep;
              const isCurrent = index + 1 === currentStep;
              
              return (
                <div key={step.id} className="relative pb-8 last:pb-0">
                  {index < orderSteps.length - 1 && (
                    <div 
                      className={`absolute left-5 top-10 w-0.5 h-full transition-colors duration-500 ${
                        isActive ? 'bg-accent' : 'bg-border'
                      }`}
                    />
                  )}
                  
                  <div className="flex items-start gap-4">
                    <div 
                      className={`
                        w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500
                        ${isActive 
                          ? 'bg-accent text-accent-foreground shadow-md' 
                          : 'bg-muted text-muted-foreground'
                        }
                        ${isCurrent ? 'ring-4 ring-accent/20 scale-110' : ''}
                      `}
                    >
                      <StepIcon className="w-5 h-5" />
                    </div>
                    
                    <div className="flex-1 pt-1">
                      <div className="flex items-center justify-between">
                        <h3 className={`font-semibold ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {step.label}
                        </h3>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{step.time}</span>
                        </div>
                      </div>
                      {isCurrent && (
                        <p className="text-sm text-primary mt-1 animate-pulse">
                          In progress...
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6 border-border mb-6">
          <h3 className="font-semibold text-foreground mb-4">Delivery Details</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Restaurant</span>
              <span className="text-foreground font-medium">{restaurant.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated Time</span>
              <span className="text-foreground font-medium">25-30 min</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery Address</span>
              <span className="text-foreground font-medium text-right">Downtown, 123 Main St</span>
            </div>
          </div>
        </Card>

        {currentStep === 4 && (
          <Button 
            onClick={() => navigate('/')}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12"
          >
            Order Again
          </Button>
        )}
      </div>
    </div>
  );
};

export default Tracking;
