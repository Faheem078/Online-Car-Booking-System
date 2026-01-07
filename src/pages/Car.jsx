
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Car as CarIcon } from "lucide-react";
import { MapPin } from 'lucide-react';
import { Users } from 'lucide-react';
import { Cog } from 'lucide-react';
import { Fuel } from 'lucide-react';
import { Star } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';

const Car = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { pickupLocation, pickupDate: _pickupDate, returnDate: _returnDate } = location.state || {};

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch('http://localhost/car%20rental/backend/admin_cars.php');
        const result = await response.json();
        if (result.status === 'success') {
          setCars(result.data);
        } else {
          setError(result.message);
        }
      } catch {
        setError('Failed to fetch cars');
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  const filteredCars = useMemo(() => {
    if (pickupLocation && pickupLocation !== 'Select city') {
      return cars.filter(car => car.location === pickupLocation);
    } else {
      return cars;
    }
  }, [pickupLocation, cars]);


  
  if (loading) return <div className="text-center mt-10">Loading cars...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">Error: {error}</div>;

  return (
    <>

    <div className="bg-gray-50 min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 flex justify-center items-center gap-2">
            <span className="text-blue-500"><CarIcon className='w-12 h-12' /></span>
            <span className='text-gray-800'>Available Cars</span>
          </h1>
          <p className="text-gray-600 text-lg">Choose from our wide selection of premium vehicles for your next adventure</p>
        </div>

        {/* Cars Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCars.map((car) => (
            <div key={car.id} className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition duration-300 hover:-translate-y-3">
              <div className="relative overflow-hidden">
                <img src={car.image ? `/${car.image}` : '/vite.svg'} alt={car.name} className="rounded-md w-full h-48 sm:h-56 md:h-60 object-cover" />
                <span className="absolute top-2 left-2 bg-white text-xs font-semibold px-2 py-1 rounded-full shadow">{car.type}</span>
                <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">{car.status}</span>
              </div>
              <div className="mt-4">
                <div className='flex justify-between items-center'>
                  <h3 className="text-lg font-semibold">{car.name}</h3>
                  <div className="text-yellow-500 text-sm flex items-center gap-1"><Star className='w-5 h-5' />{car.rating}</div>
                </div>
                <p className="text-sm text-gray-500">{car.year}</p>
                <div className="flex items-center text-sm text-gray-500 my-4 gap-1">
                  <MapPin className='w-4 h-4' /><span>{car.location}</span>
                </div>
                <div className="flex sm:items-center sm:flex-row flex-col sm:gap-10 gap-2 mt-2 text-gray-600 text-sm">
                  <span className='inline-flex items-center gap-1'><Users className='w-4 h-4 text-blue-500' /> {car.seats} seats</span>
                  <span className='inline-flex items-center gap-1'><Cog className='w-4 h-4 text-blue-500' /> {car.transmission}</span>
                  <span className='inline-flex items-center gap-1'><Fuel className='w-4 h-4 text-blue-500' /> {car.fuel}</span>
                </div>
                <div className="mt-4">
                  <p className="text-lg font-bold text-blue-500">${car.price}<span className="text-sm font-normal text-gray-500">/day</span></p>
                </div>
                <div className="flex sm:flex-row flex-col mt-4 gap-3">
                  <button
                    onClick={() => navigate('/car-details', { state: { car } })}
                    className="sm:w-1/2 w-full border border-gray-300 px-3 py-2 rounded cursor-pointer transition duration-300 hover:bg-gray-300"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => navigate('/book-now', { state: { car } })}
                    className="sm:w-1/2 w-full bg-green-600 text-white px-3 py-2 rounded cursor-pointer transition duration-300 hover:bg-green-700"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
    {/* Footer */}
    <Footer className="mt-12" />
    </>

    

  );
 
};

export default Car;
