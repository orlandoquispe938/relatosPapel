import React from 'react';
import { categories } from '../data/products';

const FilterSidebar = ({ filters, onFilterChange }) => {
  const handleCategoryChange = (categoryId) => (event) => {
    const newCategories = event.target.checked
      ? [...filters.categories, categoryId]
      : filters.categories.filter(c => c !== categoryId);
    onFilterChange({ ...filters, categories: newCategories });
  };

  const handlePriceChange = (event) => {
    const newValue = [parseInt(event.target.value), filters.priceRange[1]];
    onFilterChange({ ...filters, priceRange: newValue });
  };

  const handleRatingChange = (rating) => {
    onFilterChange({ ...filters, minRating: rating });
  };

  return (
    <div className="p-4 w-64 bg-white shadow-md">
      <h2 className="text-xl font-semibold mb-4">Filtros</h2>

      <div className="mb-6">
        <h3 className="text-lg font-medium mb-2">Categorías</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat.id)}
                onChange={handleCategoryChange(cat.id)}
                className="mr-2"
              />
              {cat.name}
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-medium mb-2">Rango de Precio</h3>
        <div className="flex items-center space-x-2">
          <span>S/.0</span>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={filters.priceRange[0]}
            onChange={handlePriceChange}
            className="flex-1"
          />
          <span>S/.{filters.priceRange[0]}</span>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-2">Calificación Mínima</h3>
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => handleRatingChange(star)}
              className={`text-2xl ${star <= filters.minRating ? 'text-yellow-400' : 'text-gray-300'}`}
            >
              ★
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;