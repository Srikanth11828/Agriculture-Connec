import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function ProducerNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.clear();
    alert('You have been logged out successfully.');
    navigate('/');
  };

  // This function is passed to NavLink to conditionally apply active class
  const getNavLinkClass = ({ isActive }) => {
    const baseClasses = 'nav-link px-3 py-2 rounded-md text-sm font-medium';
    return isActive
      ? `${baseClasses} nav-active-producer`
      : `${baseClasses} text-gray-500 hover:bg-gray-200 hover:text-gray-800`;
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <i className="fas fa-leaf text-green-600 text-2xl mr-2"></i>
              <h1 className="text-2xl font-bold text-gray-800">AgriConnect</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <NavLink to="/producer/dashboard" className={getNavLinkClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/producer/add-product" className={getNavLinkClass}>
                  Add Product
                </NavLink>
                <NavLink to="/producer/orders" className={getNavLinkClass}>
                  Orders
                </NavLink>
                <NavLink to="/producer/contact" className={getNavLinkClass}>
                  Contact
                </NavLink>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              <button
                id="logout-button"
                onClick={handleLogout}
                className="ml-4 text-gray-500 hover:text-white hover:bg-red-500 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300"
              >
                <i className="fas fa-sign-out-alt mr-2"></i>Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default ProducerNavbar;