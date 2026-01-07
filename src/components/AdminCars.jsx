import React, { useState, useEffect } from 'react';

const AdminCars = () => {
  const [cars, setCars] = useState([]);
  const [editingCar, setEditingCar] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    year: '',
    location: '',
    seats: '',
    transmission: '',
    fuel: '',
    price: '',
    rating: '',
    type: '',
    status: 'Available',
    image: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCars = () => {
    fetch('http://localhost/car%20rental/backend/admin_cars.php')
      .then(response => response.json())
      .then(result => {
        if (result.status === 'success') {
          setCars(result.data);
        } else {
          setError(result.message);
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch cars');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleInputChange = (e) => {
    if (e.target.type === 'file') {
      setFormData({ ...formData, [e.target.name]: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const addCar = () => {
    const formDataToSend = new FormData();
    Object.keys(formData).forEach(key => {
      if (formData[key] !== '' && formData[key] !== null) {
        formDataToSend.append(key, formData[key]);
      }
    });

    fetch('http://localhost/car%20rental/backend/admin_cars.php', {
      method: 'POST',
      body: formDataToSend,
    })
      .then(response => response.json())
      .then(result => {
        if (result.status === 'success') {
          setFormData({
            name: '',
            year: '',
            location: '',
            seats: '',
            transmission: '',
            fuel: '',
            price: '',
            rating: '',
            type: '',
            status: 'Available',
            image: '',
          });
          fetchCars();
        } else {
          alert(result.message);
        }
      })
      .catch(() => alert('Failed to add car'));
  };

  const updateCar = () => {
    const formDataToSend = new FormData();
    Object.keys(formData).forEach(key => {
      formDataToSend.append(key, formData[key] || '');
    });
    formDataToSend.append('id', editingCar.id);
    formDataToSend.append('action', 'update');

    fetch('http://localhost/car%20rental/backend/admin_cars.php', {
      method: 'POST',
      body: formDataToSend,
    })
      .then(response => response.json())
      .then(result => {
        if (result.status === 'success') {
          setEditingCar(null);
          setFormData({
            name: '',
            year: '',
            location: '',
            seats: '',
            transmission: '',
            fuel: '',
            price: '',
            rating: '',
            type: '',
            status: 'Available',
            image: '',
          });
          fetchCars();
        } else {
          alert(result.message);
        }
      })
      .catch(() => alert('Failed to update car'));
  };

  const deleteCar = (id) => {
    if (!confirm('Are you sure you want to delete this car?')) return;
    fetch(`http://localhost/car%20rental/backend/admin_cars.php?id=${id}`, {
      method: 'DELETE',
    })
      .then(response => response.json())
      .then(result => {
        if (result.status === 'success') {
          fetchCars();
        } else {
          alert(result.message);
        }
      })
      .catch(() => alert('Failed to delete car'));
  };

  const editCar = (car) => {
    setEditingCar(car);
    setFormData({
      name: car.name,
      year: car.year,
      location: car.location,
      seats: car.seats,
      transmission: car.transmission,
      fuel: car.fuel,
      price: car.price,
      rating: car.rating,
      type: car.type,
      status: car.status,
      image: car.image || '',
    });
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">Error: {error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Manage Cars</h1>

      {/* Add/Edit Car Form */}
      <div className="mb-6 bg-gray-100 p-4 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">{editingCar ? 'Edit Car' : 'Add New Car'}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <input name="name" value={formData.name} onChange={handleInputChange} placeholder="Name" className="px-4 py-2 border border-gray-300 rounded" />
          <input name="year" value={formData.year} onChange={handleInputChange} placeholder="Year" type="number" className="px-4 py-2 border border-gray-300 rounded" />
          <input name="location" value={formData.location} onChange={handleInputChange} placeholder="Location" className="px-4 py-2 border border-gray-300 rounded" />
          <input name="seats" value={formData.seats} onChange={handleInputChange} placeholder="Seats" type="number" className="px-4 py-2 border border-gray-300 rounded" />
          <select name="transmission" value={formData.transmission} onChange={handleInputChange} className="px-4 py-2 border border-gray-300 rounded">
            <option value="">Transmission</option>
            <option value="Manual">Manual</option>
            <option value="Automatic">Automatic</option>
          </select>
          <select name="fuel" value={formData.fuel} onChange={handleInputChange} className="px-4 py-2 border border-gray-300 rounded">
            <option value="">Fuel</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
          </select>
          <input name="price" value={formData.price} onChange={handleInputChange} placeholder="Price" type="number" step="0.01" className="px-4 py-2 border border-gray-300 rounded" />
          <input name="rating" value={formData.rating} onChange={handleInputChange} placeholder="Rating" type="number" step="0.1" min="0" max="5" className="px-4 py-2 border border-gray-300 rounded" />
          <input name="type" value={formData.type} onChange={handleInputChange} placeholder="Type" className="px-4 py-2 border border-gray-300 rounded" />
          <select name="status" value={formData.status} onChange={handleInputChange} className="px-4 py-2 border border-gray-300 rounded">
            <option value="Available">Available</option>
            <option value="Unavailable">Unavailable</option>
          </select>
          <input name="image" type="file" onChange={handleInputChange} accept="image/*" className="px-4 py-2 border border-gray-300 rounded" />
        </div>
        <div className="mt-4 flex gap-4">
          <button onClick={editingCar ? updateCar : addCar} className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            {editingCar ? 'Update Car' : 'Add Car'}
          </button>
          {editingCar && (
            <button onClick={() => { setEditingCar(null); setFormData({ name: '', year: '', location: '', seats: '', transmission: '', fuel: '', price: '', rating: '', type: '', status: 'Available', image: '' }); }} className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Cars List */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 border">ID</th>
              <th className="py-2 px-4 border">Name</th>
              <th className="py-2 px-4 border">Year</th>
              <th className="py-2 px-4 border">Location</th>
              <th className="py-2 px-4 border">Seats</th>
              <th className="py-2 px-4 border">Transmission</th>
              <th className="py-2 px-4 border">Fuel</th>
              <th className="py-2 px-4 border">Price</th>
              <th className="py-2 px-4 border">Rating</th>
              <th className="py-2 px-4 border">Type</th>
              <th className="py-2 px-4 border">Status</th>
              <th className="py-2 px-4 border">Image</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map(car => (
              <tr key={car.id}>
                <td className="py-2 px-4 border">{car.id}</td>
                <td className="py-2 px-4 border">{car.name}</td>
                <td className="py-2 px-4 border">{car.year}</td>
                <td className="py-2 px-4 border">{car.location}</td>
                <td className="py-2 px-4 border">{car.seats}</td>
                <td className="py-2 px-4 border">{car.transmission}</td>
                <td className="py-2 px-4 border">{car.fuel}</td>
                <td className="py-2 px-4 border">${car.price}</td>
                <td className="py-2 px-4 border">{car.rating}</td>
                <td className="py-2 px-4 border">{car.type}</td>
                <td className="py-2 px-4 border">{car.status}</td>
                <td className="py-2 px-4 border">
                  <img src={`/${car.image}`} alt={car.name} className="w-16 h-16 object-cover" />
                </td>
                <td className="py-2 px-4 border">
                  <button onClick={() => editCar(car)} className="px-2 py-1 bg-yellow-500 text-white rounded mr-2 hover:bg-yellow-600">Edit</button>
                  <button onClick={() => deleteCar(car.id)} className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCars;
