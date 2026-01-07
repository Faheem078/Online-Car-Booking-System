import React, { useState, useEffect } from 'react';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost/car%20rental/backend/admin.php')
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
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">Error: {error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Manage Reviews</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 border">ID</th>
              <th className="py-2 px-4 border">User</th>
              <th className="py-2 px-4 border">Car</th>
              <th className="py-2 px-4 border">Rating</th>
              <th className="py-2 px-4 border">Comment</th>
              <th className="py-2 px-4 border">Created At</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map(review => (
              <tr key={review.id}>
                <td className="py-2 px-4 border">{review.id}</td>
                <td className="py-2 px-4 border">{review.user_name}</td>
                <td className="py-2 px-4 border">{review.car_name}</td>
                <td className="py-2 px-4 border">{review.rating}</td>
                <td className="py-2 px-4 border">{review.comment}</td>
                <td className="py-2 px-4 border">{review.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminReviews;
