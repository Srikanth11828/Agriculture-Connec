import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

// --- PRODUCT DATABASE (SIMPLIFIED) ---
const products = {
  tomatoes: {
    name: 'Fresh Organic Tomatoes',
    price: '₹30',
    unit: '/ kg',
    category: 'Vegetables',
    description: 'Grown in the fertile fields of Nashik, these organic tomatoes are bursting with flavor. Perfect for salads, sauces, and sandwiches.',
    image: '/images/tomatoes.jpg',
    farmer: { name: 'Ram Singh', location: 'Nashik, Maharashtra', tel: '+919876543210' }
  },
  mangoes: {
    name: 'Alphonso Mangoes',
    price: '₹600',
    unit: '/ dozen',
    category: 'Fruits',
    description: 'Known as the "King of Fruits," these Alphonso mangoes from Ratnagiri are sweet, creamy, and have a rich flavor.',
    image: '/images/mangoes.jpg',
    farmer: { name: 'Sita Devi', location: 'Ratnagiri, Maharashtra', tel: '+919123456789' }
  },
  cucumbers: {
    name: 'Crisp Green Cucumbers',
    price: '₹20',
    unit: '/ kg',
    category: 'Vegetables',
    description: 'These cucumbers are crisp, refreshing, and perfect for salads or a healthy snack. Grown using natural farming methods.',
    image: '/images/cucumbers.jpg',
    farmer: { name: 'Mohan Lal', location: 'Pune, Maharashtra', tel: '+919555512345' }
  },
  wheat: {
    name: 'Golden Wheat Grains',
    price: '₹2,200',
    unit: '/ quintal',
    category: 'Grains',
    description: 'High-quality golden wheat grains, ideal for making flour. Sourced directly from the fields of Punjab.',
    image: '/images/wheat.jpg',
    farmer: { name: 'Harpreet Kaur', location: 'Ludhiana, Punjab', tel: '+919988776655' }
  }
};

function ProductDetailPage() {
  const navigate = useNavigate();
  const { productId } = useParams(); // Gets 'tomatoes' from '/product/tomatoes'
  const product = products[productId] || products.tomatoes; // Default to tomatoes if not found

  // --- AUTH CHECK ---
  useEffect(() => {
    if (sessionStorage.getItem('isLoggedIn') !== 'true' || sessionStorage.getItem('userType') !== 'Consumer') {
      alert('Access Denied. Please log in as a Consumer.');
      navigate('/');
    }
  }, [navigate]);
  
  // Update page title
  useEffect(() => {
    document.title = `AgriConnect - ${product.name}`;
  }, [product.name]);

  return (
    <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0 fade-in">
        <nav id="breadcrumbs" className="text-sm font-medium mb-6 text-gray-500">
          <Link to="/dashboard" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/categories" className="hover:text-blue-600">{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-4">
              <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
                <img id="product-image" src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="p-8 flex flex-col justify-center">
              <h1 id="product-name" className="text-3xl font-extrabold text-gray-900 sm:text-4xl">{product.name}</h1>
              <div id="product-price" className="mt-4">
                <p className="text-4xl font-bold text-gray-900">{product.price} <span className="text-xl font-normal text-gray-500">{product.unit}</span></p>
              </div>
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800">Description</h3>
                <p id="product-description" className="mt-2 text-base text-gray-600">{product.description}</p>
              </div>
              <div id="sold-by" className="mt-8 p-4 bg-gray-100 rounded-lg">
                <h3 className="text-md font-medium text-gray-900">Sold By</h3>
                <div className="flex items-center mt-2">
                  <img className="h-12 w-12 rounded-full" src={`https://placehold.co/48x48/EFEFEF/333?text=${product.farmer.name.charAt(0)}`} alt="Farmer" />
                  <div className="ml-4">
                    <p className="text-lg font-semibold text-gray-800">{product.farmer.name}</p>
                    <p className="text-sm text-gray-600">{product.farmer.location}</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <a id="contact-farmer-btn" href={`tel:${product.farmer.tel}`} className="w-full bg-blue-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-blue-700 transition-transform duration-300 hover:scale-105">
                  <i className="fas fa-phone-alt mr-3"></i>
                  Contact Farmer
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetailPage;