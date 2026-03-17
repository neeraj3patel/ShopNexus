
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts, setLoading, setError } from '../redux/productSlice';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import Navbar from '../components/Navbar';

const HomePage = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector(state => state.products);
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      dispatch(setLoading(true));
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/products`);
        dispatch(setProducts(res.data.products));
      } catch (err) {
        dispatch(setError('Failed to load products'));
      } finally {
        dispatch(setLoading(false));
      }
    };
    fetchProducts();
  }, [dispatch]);

  useEffect(() => {
    setFiltered(
      products.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.category?.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [products, search]);

  return (
    <div className="bg-light min-h-screen">
      <Navbar />
      {/* Banner */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-12 px-4 text-center shadow-lg">
        <h1 className="text-4xl font-extrabold mb-2 tracking-tight">Welcome to E-Shop</h1>
        <p className="text-lg mb-4">Discover the best products at unbeatable prices!</p>
        <div className="flex justify-center">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="rounded-l px-4 py-2 text-dark w-64 focus:outline-none border border-secondary"
          />
          <button className="bg-accent text-dark px-4 py-2 rounded-r font-semibold hover:bg-yellow-300 transition">Search</button>
        </div>
      </div>
      {/* Product grid */}
      <div className="container mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6 text-primary">Featured Products</h2>
        {loading && <p className="text-center text-lg text-secondary">Loading...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.length > 0 ? (
            filtered.map(product => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <p className="col-span-full text-center text-secondary">No products found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
