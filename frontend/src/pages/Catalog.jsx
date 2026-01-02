import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import SearchBar from '../components/SearchBar';
import { products } from '../data/products.js';

const ITEMS_PER_PAGE = 12;

const Catalog = () => {
  const [searchParams] = useSearchParams();

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('title');
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: [0, 100],
    minRating: 0,
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = () => {
      try {
        setLoading(true);
        setError(null);

        let fetchedProducts = [...products];

        const search = searchParams.get('search');
        const category = searchParams.get('category');

        if (search) {
          fetchedProducts = fetchedProducts.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
        } else if (category && category !== '1') { // 1 is "Todos"
          fetchedProducts = fetchedProducts.filter(p => p.categoryId === parseInt(category));
        }

        // Apply filters
        fetchedProducts = fetchedProducts.filter(product => {
          const inPriceRange = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
          const hasMinRating = product.rating >= filters.minRating;
          const inCategory = filters.categories.length === 0 || filters.categories.includes(product.categoryId);
          return inPriceRange && hasMinRating && inCategory;
        });

        // Sort
        fetchedProducts.sort((a, b) => {
          if (sortBy === 'title') return a.title.localeCompare(b.title);
          if (sortBy === 'price') return a.price - b.price;
          if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
          return 0;
        });

        setFilteredProducts(fetchedProducts);
      } catch (err) {
        setError('Failed to load products');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams, filters, sortBy]);

  const paginatedProducts = filteredProducts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center mt-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h6 className="text-red-600 text-center mt-8">
          {error}
        </h6>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Catálogo</h1>


      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-4">
          <label className="text-gray-700">Ordenar por:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded"
          >
            <option value="title">Título</option>
            <option value="price">Precio</option>
            <option value="rating">Calificación</option>
          </select>
        </div>
        <button
          onClick={() => setDrawerOpen(true)}
          className="md:hidden text-blue-600 hover:text-blue-800"
        >
          ☰ Filtros
        </button>
      </div>

      <div className="flex">
        <div className="hidden md:block w-64 mr-6">
          <FilterSidebar filters={filters} onFilterChange={handleFilterChange} />
        </div>
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {totalPages > 1 && (
            <div className="flex justify-center mt-8">
              <div className="flex space-x-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-2 rounded ${
                      page === currentPage
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setDrawerOpen(false)}></div>
          <div className="absolute left-0 top-0 h-full w-64 bg-white shadow-lg">
            <FilterSidebar filters={filters} onFilterChange={handleFilterChange} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Catalog;