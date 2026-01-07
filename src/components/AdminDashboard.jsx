import React, { useState, useEffect } from 'react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    bookings: 0,
    contacts: 0,
    cars: 0,
    brands: 0,
  });

  useEffect(() => {
    fetch('http://localhost/car%20rental/backend/admin.php')
      .then(response => response.json())
      .then(result => {
        if (result.status === 'success') {
          const data = result.data;
          setStats({
            users: data.users.length,
            bookings: data.bookings.length,
            contacts: data.contacts.length,
            cars: data.cars.length,
            brands: data.brands.length,
          });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Total Users</h3>
          <p className="text-3xl font-bold">{stats.users}</p>
        </div>
        <div className="bg-green-500 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Total Bookings</h3>
          <p className="text-3xl font-bold">{stats.bookings}</p>
        </div>
        <div className="bg-yellow-500 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Total Contacts</h3>
          <p className="text-3xl font-bold">{stats.contacts}</p>
        </div>
        <div className="bg-purple-500 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Total Cars</h3>
          <p className="text-3xl font-bold">{stats.cars}</p>
        </div>
        <div className="bg-red-500 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Total Brands</h3>
          <p className="text-3xl font-bold">{stats.brands}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
