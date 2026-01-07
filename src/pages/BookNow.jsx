import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Car, Calendar, User, CreditCard, ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';

const BookNow = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedCar = location.state?.car;

  const [formData, setFormData] = useState({
    user_id: '', // This should come from user session/authentication
    car_id: selectedCar?.id || '',
    start_date: '',
    end_date: '',
    first_name: '',
    last_name: '',
    email: '',
    phone: ''
  });

  const [totalPrice, setTotalPrice] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (selectedCar && formData.start_date && formData.end_date) {
      const start = new Date(formData.start_date);
      const end = new Date(formData.end_date);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      if (days > 0) {
        setTotalPrice(days * selectedCar.price);
      }
    }
  }, [formData.start_date, formData.end_date, selectedCar]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // For demo purposes, using a dummy user_id. In a real app, this would come from authentication
      const bookingData = {
        ...formData,
        user_id: 1, // Replace with actual user ID from session
        total_price: totalPrice
      };

      const response = await fetch('http://localhost/car%20rental/backend/book.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(bookingData),
      });

      const result = await response.json();

      if (result.status === 'success') {
        alert('Booking successful! Your booking ID is: ' + result.booking_id);
        navigate('/');
      } else {
        alert('Booking failed: ' + result.message);
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!selectedCar) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Car Selected</h2>
          <p className="text-gray-600 mb-6">Please select a car from the Cars page to proceed with booking.</p>
          <button
            onClick={() => navigate('/car')}
            className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition duration-300"
          >
            Go to Cars
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
    <div className="bg-gray-50 min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-500 hover:text-blue-700 transition duration-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Car Details */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Car className="w-6 h-6 text-blue-500" />
              Selected Car
            </h2>
            <div className="flex gap-4 mb-4">
              <img src={selectedCar.image} alt={selectedCar.name} className="w-32 h-24 object-cover rounded-md" />
              <div>
                <h3 className="text-xl font-semibold">{selectedCar.name}</h3>
                <p className="text-gray-600">{selectedCar.year} • {selectedCar.location}</p>
                <p className="text-blue-500 font-bold">${selectedCar.price}/day</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div><strong>Seats:</strong> {selectedCar.seats}</div>
              <div><strong>Transmission:</strong> {selectedCar.transmission}</div>
              <div><strong>Fuel:</strong> {selectedCar.fuel}</div>
              <div><strong>Type:</strong> {selectedCar.type}</div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-blue-500" />
              Booking Details
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                  <input
                    type="date"
                    name="start_date"
                    value={formData.start_date}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                  <input
                    type="date"
                    name="end_date"
                    value={formData.end_date}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoComplete="given-name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoComplete="family-name"
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoComplete="tel"
                  required
                />
              </div>

              {totalPrice > 0 && (
                <div className="bg-blue-50 p-4 rounded-md mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Total Price:</span>
                    <span className="text-2xl font-bold text-blue-600">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <CreditCard className="w-5 h-5" />
                {isSubmitting ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          </div>
    </div>
     </div>
      </div>
      <Footer/>
    </>
  );
};

export default BookNow;
