import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SortControlsProps {
  sortBy: 'name' | 'price' | 'rating';
  onSortChange: (value: 'name' | 'price' | 'rating') => void;
}

export const SortControls: React.FC<SortControlsProps> = ({ sortBy, onSortChange }) => {
  return (
    <div className="flex items-center space-x-2">
      <label htmlFor="sort-select" className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Ordenar por:
      </label>
      <div className="relative">
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as 'name' | 'price' | 'rating')}
          className="appearance-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
          aria-label="Ordenar productos"
        >
          <option value="name">Nombre</option>
          <option value="price">Precio</option>
          <option value="rating">Valoración</option>
        </select>
        <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
};
