import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// In a real app, this data would come from an API
const allProducts = [
  { id: 'tomatoes', name: 'Fresh Organic Tomatoes', price: '₹30', unit: '/ kg', farmer: 'Ram Singh', category: 'vegetable', img: '/images/tomatoes.jpg' },
  { id: 'mangoes', name: 'Alphonso Mangoes', price: '₹600', unit: '/ dozen', farmer: 'Sita Devi', category: 'fruit', img: '/images/mangoes.jpg' },
  { id: 'cucumbers', name: 'Crisp Green Cucumbers', price: '₹20', unit: '/ kg', farmer: 'Mohan Lal', category: 'vegetable', img: '/images/cucumbers.jpg' },
  { id: 'wheat', name: 'Golden Wheat Grains', price: '₹2,200', unit: '/ quintal', farmer: 'Harpreet Kaur', category: 'grain', img: '/images/wheat.jpg' },
  { id: 'milk', name: 'Fresh Cow Milk', price: '₹50', unit: '/ liter', farmer: 'Raju Yadav', category: 'dairy', img: '/images/milk.jpeg' },
];

const filters = [
  { key: 'all', name: 'All' },
  { key: 'vegetable', name: 'Vegetables' },
  { key: 'fruit', name: 'Fruits' },
  { key: 'grain', name: 'Grains' },
  { key: 'dairy', name: 'Dairy' },
];

function ConsumerDashboard() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  // --- AUTH CHECK ---
  useEffect(() => {
    if (sessionStorage.getItem('isLoggedIn') !== 'true' || sessionStorage.getItem('userType') !== 'Consumer') {
      alert('Access Denied. Please log in as a Consumer to view this page.');
      navigate('/');
    }
  }, [navigate]);

  // --- FILTERING LOGIC ---
  useEffect(() => {
    // This checks if we came from the categories page
    const preselectedCategory = sessionStorage.getItem('preselectedCategory');
    if (preselectedCategory) {
      handleFilterChange(preselectedCategory);
      sessionStorage.removeItem('preselectedCategory'); // Clean up
    }
  }, []); // Runs only once on mount

  const handleFilterChange = (category) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setFilteredProducts(allProducts);
    } else {
      setFilteredProducts(allProducts.filter(p => p.category === category));
    }
  };

  return (
    <>
      <header className="bg-blue-600 text-white fade-in">
        <div className="max-w-4xl mx-auto text-center py-20 px-4">
          <h2 className="text-4xl md:text-5xl font-extrabold">Freshness You Can Trust</h2>
          <p className="mt-4 text-lg text-blue-100">The best produce, straight from local farms to your table.</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-12 sm:px-6 lg:px-8">
        <div id="category-filters" className="flex justify-center flex-wrap gap-3 mb-10 fade-in" style={{ '--delay': '200ms' }}>
          {filters.map(filter => (
            <button
              key={filter.key}
              onClick={() => handleFilterChange(filter.key)}
              className={`filter-btn py-2 px-5 rounded-full text-sm font-semibold border ${
                selectedCategory === filter.key
                  ? 'filter-active'
                  : 'bg-white text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        <div id="product-grid" className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8 fade-in" style={{ '--delay': '400ms' }}>
          {filteredProducts.map(product => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="product-card group block bg-white rounded-lg shadow-lg overflow-hidden transition duration-300 hover:shadow-2xl"
            >
              <div className="image-wrapper w-full h-56">
                <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-md font-semibold text-gray-800">{product.name}</h3>
                <p className="mt-2 text-lg font-bold text-gray-900">
                  {product.price} <span className="text-sm font-normal text-gray-500">{product.unit}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">Farmer: {product.farmer}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}

export default ConsumerDashboard;