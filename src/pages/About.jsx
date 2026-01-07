
import React from 'react';
import Footer from '../components/Footer';
const About = () => {
  return (
    <>
    <div className="about-container bg-gray-50 min-h-screen py-12 px-4">
      {/* Hero Section */}
      <section className="about-hero text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">About AutoRent</h1>
        <p className="text-lg text-gray-600">Your trusted partner for reliable and affordable car rentals.</p>
      </section>

      {/* About Content */}
      <section className="about-content max-w-4xl mx-auto">
        <div className="about-box bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Who We Are</h2>
          <p className="text-gray-700">
            AutoRent is a modern car rental platform designed to make your
            journey smooth, affordable, and stress-free. Whether you're
            traveling for business, leisure, or daily use, we provide the
            perfect vehicle for every need. Founded with a passion for mobility,
            we have been serving customers worldwide since 2010.
          </p>
        </div>

        <div className="about-box bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-700">
           

Our mission is simple — to provide safe, affordable, and high-quality rental vehicles while delivering exceptional customer service at every step. We strive to make car rentals easy, transparent, and accessible for everyone, whether for daily travel, business needs, or long journeys.

We are committed to offering a seamless booking experience, well-maintained vehicles, and flexible rental options that suit every customer’s lifestyle. Through innovation, reliability, and customer-focused service, we aim to build long-lasting trust and ensure complete satisfaction with every ride.

At AutoRent, we don’t just rent cars — we create comfortable, convenient, and dependable travel experiences that empower our customers to move with confidence.
          </p>
        </div>

        <div className="about-box bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">What We Offer</h2>
          <ul className="text-gray-700 space-y-2">
            <li className="flex items-center"><span className="mr-2">🚗</span> Wide range of premium and economy cars</li>
            <li className="flex items-center"><span className="mr-2">📍</span> Multiple pickup and drop-off locations</li>
            <li className="flex items-center"><span className="mr-2">🕒</span> 24/7 customer support</li>
            <li className="flex items-center"><span className="mr-2">💰</span> Transparent and affordable pricing</li>
            <li className="flex items-center"><span className="mr-2">🔒</span> Safe & well-maintained vehicles</li>
            <li className="flex items-center"><span className="mr-2">🌍</span> Global coverage with local expertise</li>
          </ul>
        </div>

        <div className="about-box bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Why Choose Us?</h2>
          <p className="text-gray-700">
            With a focus on customer satisfaction, AutoRent combines modern
            technology with quality service to deliver a smooth and reliable
            car rental experience every time. Our team of experts ensures that
            every vehicle meets the highest standards of safety and performance.
            Join thousands of satisfied customers who trust AutoRent for their
            travel needs.
          </p>
        </div>
      
        <hr></hr>
        <div className="about-box bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Contact Us</h2>
          <p className="text-gray-700">
            Have questions? Reach out to our support team at support@autorent.com
            or call us at 1-800-AUTORENT. We're here to help!
          </p>
        </div>
      </section>
       <hr></hr>
    </div>
    <div className="mt-12">
  <Footer />
</div>
     
    </>
  );
};

export default About;
