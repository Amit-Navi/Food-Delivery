import { Pizza, Beef, Salad, IceCream } from 'lucide-react';

const categories = [
  { id: 1, name: 'Pizza', icon: Pizza, color: 'text-primary' },
  { id: 2, name: 'Burgers', icon: Beef, color: 'text-primary' },
  { id: 3, name: 'Healthy', icon: Salad, color: 'text-accent' },
  { id: 4, name: 'Desserts', icon: IceCream, color: 'text-primary' },
];

export const CategoryList = ({ selectedCategory, onCategorySelect }) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => {
        const Icon = category.icon;
        const isSelected = selectedCategory === category.id;
        
        return (
          <button
            key={category.id}
            onClick={() => onCategorySelect(category.id)}
            className={`
              flex flex-col items-center gap-2 min-w-[80px] p-3 rounded-xl
              transition-all duration-200
              ${isSelected 
                ? 'bg-primary text-primary-foreground shadow-md' 
                : 'bg-card hover:bg-muted border border-border'
              }
            `}
          >
            <Icon className={`w-6 h-6 ${isSelected ? 'text-primary-foreground' : category.color}`} />
            <span className="text-sm font-medium whitespace-nowrap">{category.name}</span>
          </button>
        );
      })}
    </div>
  );
};
