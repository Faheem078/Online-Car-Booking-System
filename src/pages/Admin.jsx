import React, { useState } from 'react';
import AdminDashboard from '../components/AdminDashboard';
import AdminBrands from '../components/AdminBrands';
import AdminCars from '../components/AdminCars';
import AdminBookings from '../components/AdminBookings';
import AdminContacts from '../components/AdminContacts';
import AdminUsers from '../components/AdminUsers';
import AdminReviews from '../components/AdminReviews';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', component: AdminDashboard },
    { id: 'users', label: 'Users', component: AdminUsers },
    { id: 'bookings', label: 'Bookings', component: AdminBookings },
    { id: 'contacts', label: 'Contacts', component: AdminContacts },
    { id: 'cars', label: 'Cars', component: AdminCars },
    { id: 'brands', label: 'Brands', component: AdminBrands },
    { id: 'reviews', label: 'Reviews', component: AdminReviews },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-xl font-bold text-gray-900">Admin Panel</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-6">
            {ActiveComponent && <ActiveComponent />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
