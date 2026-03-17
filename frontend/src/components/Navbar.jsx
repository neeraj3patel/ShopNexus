import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="bg-gray-800 p-4 text-white flex justify-between">
    <div>
      <Link to="/" className="font-bold text-xl">E-Shop</Link>
    </div>
    <div>
      <Link to="/cart" className="mr-4">Cart</Link>
      <Link to="/login" className="mr-4">Login</Link>
      <Link to="/register">Register</Link>
    </div>
  </nav>
);

export default Navbar;
