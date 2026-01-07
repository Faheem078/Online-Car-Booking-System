import React, { useState, useEffect } from 'react';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    user_id: '',
    rating: '',
    comment: ''
  });
  const [submitLoading, setSubmitLoading] = useState(false);

  const fetchReviews = () => {
    fetch('http://localhost/car%20rental/backend/reviews.php')
      .then(response => response.json())
      .then(result => {
        if (result.status === 'success') {
          setReviews(result.data.reviews || []);
        } else {
          setError(result.message);
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch reviews');
        setLoading(false);
      });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitLoading(true);

    fetch('http://localhost/car%20rental/backend/reviews.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
      .then(response => response.json())
      .then(result => {
        if (result.status === 'success') {
          alert('Review added successfully');
          setFormData({ user_id: '', rating: '', comment: '' });
          fetchReviews(); // Refresh reviews
        } else {
          alert('Error: ' + result.message);
        }
        setSubmitLoading(false);
      })
      .catch(() => {
        alert('Failed to add review');
        setSubmitLoading(false);
      });
  };

  if (loading) return <div className="text-center mt-10">Loading reviews...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">Error: {error}</div>;

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Customer Reviews</h2>

        {/* Display Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map(review => (
            <div key={review.id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-yellow-500">
                  {'★'.repeat(Math.floor(review.rating))}{'☆'.repeat(5 - Math.floor(review.rating))}
                </div>
                <span className="ml-2 text-gray-600">{review.rating}/5</span>
              </div>
              <p className="text-gray-700 mb-4">"{review.comment}"</p>
              <p className="text-sm text-gray-500">- {review.first_name} {review.last_name}</p>
              <p className="text-xs text-gray-400">{new Date(review.created_at).toLocaleDateString()}</p>
            </div>
          ))}
        </div>

        {/* Add Review Form */}
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md mx-auto">
          <h3 className="text-2xl font-bold mb-6 text-center">Add Your Review</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">User ID</label>
              <input
                type="number"
                name="user_id"
                value={formData.user_id}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Rating (1-5)</label>
              <input
                type="number"
                name="rating"
                min="1"
                max="5"
                value={formData.rating}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Comment</label>
              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="4"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={submitLoading}
              className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {submitLoading ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
