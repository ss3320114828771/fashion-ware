'use client';
import { useState, useEffect } from 'react';

export default function AdminPanel() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', price: '', description: '', imageUrl: '', category: 'Men' });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/products', {
      method: 'POST',
      body: JSON.stringify({ ...formData, price: parseFloat(formData.price) }),
    });
    fetchProducts();
    setFormData({ name: '', price: '', description: '', imageUrl: '', category: 'Men' });
  };

  const handleDelete = async (id: string) => {
    if(confirm('Are you sure?')) {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
      fetchProducts();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {/* Add Product Form */}
        <div className="md:col-span-1 bg-white p-8 rounded-2xl shadow-xl h-fit">
          <h2 className="text-2xl font-bold mb-6">Add New Product</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input 
              placeholder="Product Name" 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-violet-500 outline-none" 
              required 
            />
            <input 
              placeholder="Price" 
              type="number" 
              value={formData.price}
              onChange={e => setFormData({...formData, price: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-violet-500 outline-none" 
              required 
            />
            <textarea 
              placeholder="Description" 
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-violet-500 outline-none" 
              required 
            />
            <input 
              placeholder="Image URL" 
              value={formData.imageUrl}
              onChange={e => setFormData({...formData, imageUrl: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-violet-500 outline-none" 
              required 
            />
            <select 
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value})}
              className="w-full p-3 border rounded-lg outline-none"
            >
              <option>Men</option>
              <option>Women</option>
              <option>Accessories</option>
            </select>
            <button type="submit" className="w-full bg-violet-600 text-white p-3 rounded-lg hover:bg-violet-700 transition-colors font-semibold">
              Add Product
            </button>
          </form>
        </div>

        {/* Product List */}
        <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold mb-6">Inventory</h2>
          <div className="space-y-4">
            {products.map((p: any) => (
              <div key={p.id} className="flex items-center justify-between border-b pb-4">
                <div className="flex gap-4 items-center">
                  <img src={p.imageUrl} alt={p.name} className="w-16 h-16 object-cover rounded-md" />
                  <div>
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="text-gray-500">${p.price}</p>
                  </div>
                </div>
                <button onClick={() => handleDelete(p.id)} className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}