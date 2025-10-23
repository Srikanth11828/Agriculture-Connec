import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const orders = [
  { id: '#AC2025-001', date: 'August 02, 2025', status: 'Delivered', total: '₹1,250.00' },
  { id: '#AC2025-002', date: 'August 03, 2025', status: 'Shipped', total: '₹840.00' },
  { id: '#AC2025-003', date: 'August 03, 2025', status: 'Processing', total: '₹300.00' },
];

const getStatusClass = (status) => {
  switch (status) {
    case 'Delivered': return 'bg-green-100 text-green-800';
    case 'Shipped': return 'bg-yellow-100 text-yellow-800';
    case 'Processing': return 'bg-blue-100 text-blue-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

function MyOrdersPage() {
  const navigate = useNavigate();

  // --- AUTH CHECK ---
  useEffect(() => {
    if (sessionStorage.getItem('isLoggedIn') !== 'true' || sessionStorage.getItem('userType') !== 'Consumer') {
      alert('Access Denied. Please log in as a Consumer to view this page.');
      navigate('/');
    }
  }, [navigate]);

  const handleViewDetails = (order) => {
    alert(
      `Order Details:\n\n` +
      `Order ID: ${order.id}\n` +
      `Date: ${order.date}\n` +
      `Status: ${order.status}\n` +
      `Total: ${order.total}`
    );
  };

  return (
    <main className="max-w-7xl mx-auto py-12 sm:px-6 lg:px-8">
      <div className="px-4 md:px-0 fade-in">
        <h1 className="text-3xl font-extrabold text-gray-900">Your Order History</h1>
        <p className="mt-2 text-md text-gray-600">View and track your past and current orders.</p>
      </div>

      <div className="mt-8 flex flex-col fade-in" style={{ '--delay': '200ms' }}>
        <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
            <div className="shadow-lg overflow-hidden border-b border-gray-200 sm:rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-200">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Order ID</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Date</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Status</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Total</th>
                    <th scope="col" className="relative px-6 py-3"><span className="sr-only">View</span></th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-semibold">{order.total}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleViewDetails(order)}
                          className="view-details-btn text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default MyOrdersPage;