import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => (
  <div className="border rounded p-4 shadow hover:shadow-lg">
    <img src={product.images[0]} alt={product.title} className="w-full h-48 object-cover mb-2" />
    <h2 className="text-lg font-semibold mb-1">{product.title}</h2>
    <p className="text-gray-700 mb-2">${product.price}</p>
    <Link to={`/product/${product._id}`} className="bg-blue-500 text-white px-4 py-2 rounded">View</Link>
  </div>
);

export default ProductCard;
