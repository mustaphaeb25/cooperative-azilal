import { Link } from 'react-router-dom';
import type { Category } from '@/types/product.types';
import { cn } from '@/utils/cn';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory?: string;
  className?: string;
}

export function CategoryFilter({ categories, selectedCategory, className }: CategoryFilterProps) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      <Link
        to="/shop"
        className={cn(
          'px-4 py-2 rounded-full text-sm font-medium transition-colors',
          !selectedCategory
            ? 'bg-primary-500 text-white'
            : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'
        )}
      >
        All
      </Link>
      
      {categories.map((category) => (
        <Link
          key={category.id}
          to={`/shop?category=${category.id}`}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-colors',
            selectedCategory === category.id
              ? 'bg-primary-500 text-white'
              : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'
          )}
        >
          {category.name}
        </Link>
      ))}
    </div>
  );
}

export default CategoryFilter;