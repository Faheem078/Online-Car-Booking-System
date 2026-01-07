import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Car, Calendar, User, CreditCard, ArrowLeft, MapPin, Users, Cog, Fuel, Star } from 'lucide-react';
import Footer from '../components/Footer';

const CarDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedCar = location.state?.car;

  if (!selectedCar) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Car Selected</h2>
          <p className="text-gray-600 mb-6">Please select a car from the Cars page to view details.</p>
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
      <div className="max-w-6xl mx-auto">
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
          {/* Car Image and Basic Info */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="relative overflow-hidden mb-6">
              <img src={selectedCar.image ? `/${selectedCar.image}` : '/vite.svg'} alt={selectedCar.name} className="rounded-md w-full h-64 object-cover" />
              <span className="absolute top-4 left-4 bg-white text-sm font-semibold px-3 py-1 rounded-full shadow">{selectedCar.type}</span>
              <span className="absolute top-4 right-4 bg-green-500 text-white text-sm px-3 py-1 rounded-full">{selectedCar.status}</span>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">{selectedCar.name}</h1>
                  <p className="text-gray-600">{selectedCar.year}</p>
                </div>
                <div className="text-right">
                  <div className="text-yellow-500 flex items-center gap-1 mb-1">
                    <Star className='w-5 h-5' />
                    <span className="font-semibold">{selectedCar.rating}</span>
                  </div>
                  <p className="text-3xl font-bold text-blue-500">${selectedCar.price}<span className="text-lg font-normal text-gray-500">/day</span></p>
                </div>
              </div>

              <div className="flex items-center text-gray-600 gap-1">
                <MapPin className='w-5 h-5' />
                <span>{selectedCar.location}</span>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                <div className="text-center">
                  <Users className='w-6 h-6 text-blue-500 mx-auto mb-2' />
                  <p className="text-sm text-gray-600">Seats</p>
                  <p className="font-semibold">{selectedCar.seats}</p>
                </div>
                <div className="text-center">
                  <Cog className='w-6 h-6 text-blue-500 mx-auto mb-2' />
                  <p className="text-sm text-gray-600">Transmission</p>
                  <p className="font-semibold">{selectedCar.transmission}</p>
                </div>
                <div className="text-center">
                  <Fuel className='w-6 h-6 text-blue-500 mx-auto mb-2' />
                  <p className="text-sm text-gray-600">Fuel</p>
                  <p className="font-semibold">{selectedCar.fuel}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Information and Actions */}
          <div className="space-y-6">
            {/* Features */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h2 className="text-xl font-bold mb-4">Features & Amenities</h2>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full font-medium">
                  Air Conditioning
                </span>
                <span className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full font-medium">
                  GPS Navigation
                </span>
                <span className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full font-medium">
                  Bluetooth
                </span>
                <span className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full font-medium">
                  USB Charging
                </span>
              </div>
            </div>

            {/* Booking Actions */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h2 className="text-xl font-bold mb-4">Ready to Book?</h2>
              <p className="text-gray-600 mb-6">
                Reserve this {selectedCar.name} for your next adventure. Our easy booking process ensures a smooth experience.
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => navigate('/book-now', { state: { car: selectedCar } })}
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 transition duration-300 flex items-center justify-center gap-2 font-semibold"
                >
                  <Calendar className="w-5 h-5" />
                  Book Now
                </button>

                <button
                  onClick={() => navigate('/contact')}
                  className="w-full border border-blue-500 text-blue-500 py-3 px-4 rounded-md hover:bg-blue-50 transition duration-300 flex items-center justify-center gap-2 font-semibold"
                >
                  <User className="w-5 h-5" />
                  Contact Us for More Info
                </button>
              </div>
            </div>

            {/* Additional Information */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h2 className="text-xl font-bold mb-4">Important Information</h2>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Valid driver's license required</li>
                <li>• Insurance coverage included</li>
                <li>• 24/7 roadside assistance available</li>
                <li>• Free cancellation up to 24 hours before pickup</li>
                <li>• GPS navigation system included</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default CarDetails;
