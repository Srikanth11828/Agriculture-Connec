import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function ProducerDashboard() {
  const navigate = useNavigate();

  // --- AUTH CHECK ---
  useEffect(() => {
    if (sessionStorage.getItem('isLoggedIn') !== 'true' || sessionStorage.getItem('userType') !== 'Producer') {
      alert('Access Denied. Please log in as a Producer to view this page.');
      navigate('/');
    }
  }, [navigate]);

  return (
    <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="pb-5 border-b border-gray-200 fade-in">
          <h2 className="text-3xl font-bold leading-7 text-gray-900">Welcome back, Farmer! 🌱</h2>
          <p className="mt-2 text-md text-gray-600">Here's an overview of your store performance.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 mt-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Stat Cards */}
          <div className="stat-card fade-in bg-white overflow-hidden shadow-lg rounded-lg p-5 transform transition hover:-translate-y-2 duration-300" style={{'--delay': '100ms'}}>
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-500 rounded-md p-3"><i className="fas fa-seedling fa-lg text-white"></i></div>
              <div className="ml-5 w-0 flex-1"><dl><dt className="text-sm font-medium text-gray-500 truncate">Total Products</dt><dd className="text-3xl font-semibold text-gray-900">12</dd></dl></div>
            </div>
          </div>
          <div className="stat-card fade-in bg-white overflow-hidden shadow-lg rounded-lg p-5 transform transition hover:-translate-y-2 duration-300" style={{'--delay': '200ms'}}>
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-yellow-500 rounded-md p-3"><i className="fas fa-shopping-cart fa-lg text-white"></i></div>
              <div className="ml-5 w-0 flex-1"><dl><dt className="text-sm font-medium text-gray-500 truncate">Pending Orders</dt><dd className="text-3xl font-semibold text-gray-900">5</dd></dl></div>
            </div>
          </div>
          <div className="stat-card fade-in bg-white overflow-hidden shadow-lg rounded-lg p-5 transform transition hover:-translate-y-2 duration-300" style={{'--delay': '300ms'}}>
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-500 rounded-md p-3"><i className="fas fa-rupee-sign fa-lg text-white"></i></div>
              <div className="ml-5 w-0 flex-1"><dl><dt className="text-sm font-medium text-gray-500 truncate">Revenue (Month)</dt><dd className="text-3xl font-semibold text-gray-900">85.4K</dd></dl></div>
            </div>
          </div>
          <div className="stat-card fade-in bg-green-600 overflow-hidden shadow-lg rounded-lg hover:bg-green-700 transition transform hover:-translate-y-2 duration-300" style={{'--delay': '400ms'}}>
            <Link to="/producer/add-product" className="block h-full p-5">
              <div className="h-full flex flex-col justify-center items-center text-white">
                <i className="fas fa-plus-circle fa-2x"></i>
                <p className="mt-2 font-semibold">Add New Product</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Your Products List */}
        <div className="mt-10 fade-in" style={{ '--delay': '500ms' }}>
          <h3 className="text-2xl font-bold text-gray-900">Your Products</h3>
          <div className="mt-4 bg-white shadow-lg overflow-hidden sm:rounded-md">
            <ul role="list" className="divide-y divide-gray-200">
              <li>
                <Link to="#" className="block hover:bg-gray-50 transition duration-300">
                  <div className="flex items-center px-4 py-4 sm:px-6">
                    <div className="min-w-0 flex-1 flex items-center">
                      <div className="flex-shrink-0">
                        <img className="h-16 w-16 rounded-lg object-cover shadow-sm" src="/images/tomatoes.jpg" alt="Tomatoes" />
                      </div>
                      <div className="min-w-0 flex-1 px-4 md:grid md:grid-cols-2 md:gap-4">
                        <div><p className="text-lg font-semibold text-green-700 truncate">Fresh Organic Tomatoes</p><p className="mt-1 flex items-center text-sm text-gray-500">In Stock: 50 kg</p></div>
                        <div className="hidden md:block"><div><p className="text-sm text-gray-900">Price: <span className="font-semibold">₹30 / kg</span></p><p className="mt-1 text-sm text-gray-500">Listed on: Aug 1, 2025</p></div></div>
                      </div>
                    </div>
                    <div><i className="fas fa-chevron-right text-gray-400"></i></div>
                  </div>
                </Link>
              </li>
              <li>
                <Link to="#" className="block hover:bg-gray-50 transition duration-300">
                  <div className="flex items-center px-4 py-4 sm:px-6">
                    <div className="min-w-0 flex-1 flex items-center">
                      <div className="flex-shrink-0">
                        <img className="h-16 w-16 rounded-lg object-cover shadow-sm" src="/images/wheat.jpg" alt="Golden Wheat" />
                      </div>
                      <div className="min-w-0 flex-1 px-4 md:grid md:grid-cols-2 md:gap-4">
                        <div><p className="text-lg font-semibold text-green-700 truncate">Golden Wheat Grains</p><p className="mt-1 flex items-center text-sm text-gray-500">In Stock: 250 kg</p></div>
                        <div className="hidden md:block"><div><p className="text-sm text-gray-900">Price: <span className="font-semibold">₹2,200 / quintal</span></p><p className="mt-1 text-sm text-gray-500">Listed on: July 28, 2025</p></div></div>
                      </div>
                    </div>
                    <div><i className="fas fa-chevron-right text-gray-400"></i></div>
                  </div>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProducerDashboard;