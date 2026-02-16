import { Category } from '../../../types';

interface Props {
  selectedCategory: Category | null;
  onCategoryChange: (category: Category | null) => void;
}

const categories: Category[] = [
  'Engine Parts',
  'Transmission',
  'Brakes',
  'Suspension',
  'Electrical',
  'Body Parts',
  'Interior',
  'Wheels & Tires',
  'Exhaust',
  'Cooling System'
];

export default function CategoryFilter({ selectedCategory, onCategoryChange }: Props) {
  return (
    <div className="space-y-2">
      <h3 className="font-medium text-gray-900">Categories</h3>
      <div className="space-y-1">
        <button
          onClick={() => onCategoryChange(null)}
          className={`w-full text-left px-2 py-1 rounded-md text-sm ${
            !selectedCategory
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          All Categories
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`w-full text-left px-2 py-1 rounded-md text-sm ${
              selectedCategory === category
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}