import React, { useState, useEffect } from 'react';

const AdminBrands = () => {
  const [brands, setBrands] = useState([]);
  const [editingBrand, setEditingBrand] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
  });
  const [loading, setLoading] = useState(true);

  const fetchBrands = () => {
    // Assuming there's a backend endpoint for brands, e.g., admin_brands.php
    // For now, using a placeholder since it's not implemented
    setBrands([]); // Placeholder
    setLoading(false);
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addBrand = () => {
    // Placeholder for adding brand
    alert('Add brand functionality not implemented yet');
  };

  const updateBrand = () => {
    // Placeholder for updating brand
    alert('Update brand functionality not implemented yet');
    setEditingBrand(null);
    setFormData({ name: '' });
  };

  const deleteBrand = () => {
    if (!confirm('Are you sure you want to delete this brand?')) return;
    // Placeholder for deleting brand
    alert('Delete brand functionality not implemented yet');
  };

  const editBrand = (brand) => {
    setEditingBrand(brand);
    setFormData({
      name: brand.name,
    });
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Manage Brands</h1>

      {/* Add/Edit Brand Form */}
      <div className="mb-6 bg-gray-100 p-4 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">{editingBrand ? 'Edit Brand' : 'Add New Brand'}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="name" value={formData.name} onChange={handleInputChange} placeholder="Brand Name" className="px-4 py-2 border border-gray-300 rounded" />
        </div>
        <div className="mt-4 flex gap-4">
          <button onClick={editingBrand ? updateBrand : addBrand} className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            {editingBrand ? 'Update Brand' : 'Add Brand'}
          </button>
          {editingBrand && (
            <button onClick={() => { setEditingBrand(null); setFormData({ name: '' }); }} className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Brands List */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 border">ID</th>
              <th className="py-2 px-4 border">Name</th>
              <th className="py-2 px-4 border">Created At</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {brands.map(brand => (
              <tr key={brand.id}>
                <td className="py-2 px-4 border">{brand.id}</td>
                <td className="py-2 px-4 border">{brand.name}</td>
                <td className="py-2 px-4 border">{brand.created_at}</td>
                <td className="py-2 px-4 border">
                  <button onClick={() => editBrand(brand)} className="px-2 py-1 bg-yellow-500 text-white rounded mr-2 hover:bg-yellow-600">Edit</button>
                  <button onClick={() => deleteBrand(brand.id)} className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBrands;
