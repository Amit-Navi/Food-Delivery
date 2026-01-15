import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { SearchBar } from '@/components/SearchBar';
import { CategoryList } from '@/components/CategoryList';
import { RestaurantCard } from '@/components/RestaurantCard';
import { mockRestaurants } from '@/data/mockData';

export const Home = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState('Downtown, 123 Main St');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredRestaurants = mockRestaurants.filter(restaurant => {
    if (searchQuery) {
      return restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
             restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header 
        location={location} 
        onLocationClick={() => alert('Location selector would open here')}
      />
      
      <div className="container mx-auto px-4 py-6 space-y-6">
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              What would you like to eat?
            </h1>
            <p className="text-muted-foreground">Order from your favorite restaurants</p>
          </div>
          
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
          />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Categories</h2>
          <CategoryList 
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">
              {searchQuery ? 'Search Results' : 'Popular Restaurants'}
            </h2>
            <span className="text-sm text-muted-foreground">
              {filteredRestaurants.length} restaurants
            </span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard 
                key={restaurant.id}
                restaurant={restaurant}
                onClick={() => navigate(`/restaurant/${restaurant.id}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
