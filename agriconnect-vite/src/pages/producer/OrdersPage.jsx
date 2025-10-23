import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const initialOrders = [
  { id: '#AC2025-003', customer: 'Priya Sharma', product: 'Fresh Organic Tomatoes (10kg)', status: 'Processing' },
  { id: '#AC2025-002', customer: 'Amit Kumar', product: 'Alphonso Mangoes (2 dozen)', status: 'Shipped' },
  { id: '#AC2025-001', customer: 'Sunita Rao', product: 'Golden Wheat Grains (1 quintal)', status: 'Delivered' },
];

const statusConfig = {
  Processing: { text: 'Processing', class: 'bg-blue-100 text-blue-800', next: 'Shipped', action: 'Mark as Shipped' },
  Shipped: { text: 'Shipped', class: 'bg-yellow-100 text-yellow-800', next: 'Delivered', action: 'Mark as Delivered' },
  Delivered: { text: 'Delivered', class: 'bg-green-100 text-green-800', next: null, action: 'Completed' },
};

function OrdersPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState(initialOrders);

  // --- AUTH CHECK ---
  useEffect(() => {
    if (sessionStorage.getItem('isLoggedIn') !== 'true' || sessionStorage.getItem('userType') !== 'Producer') {
      alert('Access Denied. Please log in as a Producer to view this page.');
      navigate('/');
    }
  }, [navigate]);

  const handleStatusUpdate = (orderId) => {
    setOrders(currentOrders =>
      currentOrders.map(order => {
        if (order.id === orderId) {
          const currentStatus = order.status;
          const nextStatus = statusConfig[currentStatus].next;
          if (nextStatus) {
            return { ...order, status: nextStatus };
          }
        }
        return order;
      })
    );
    alert('Order status has been updated!');
  };

  return (
    <main className="max-w-7xl mx-auto py-12 sm:px-6 lg:px-8">
      <div className="px-4 md:px-0 fade-in">
        <h1 className="text-3xl font-extrabold text-gray-900">Incoming Orders</h1>
        <p className="mt-2 text-md text-gray-600">Manage and fulfill orders from your customers.</p>
      </div>

      <div className="mt-8 flex flex-col fade-in" style={{ '--delay': '200ms' }}>
        <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
            <div className="shadow-lg overflow-hidden border-b border-gray-200 sm:rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-200">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Order ID</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Customer</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Product</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Status</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {orders.map((order) => {
                    const statusInfo = statusConfig[order.status];
                    const isDisabled = !statusInfo.next;
                    
                    return (
                      <tr key={order.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.customer}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{order.product}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`status-badge px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusInfo.class}`}>
                            {statusInfo.text}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => !isDisabled && handleStatusUpdate(order.id)}
                            className={`action-link ${isDisabled ? 'disabled' : 'text-green-600 hover:text-green-800'}`}
                            disabled={isDisabled}
                          >
                            {statusInfo.action}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default OrdersPage;