import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../redux/cartSlice';
import Navbar from '../components/Navbar';

const CartPage = () => {
  const { items, total } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Cart</h1>
        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div>
            <ul>
              {items.map(item => (
                <li key={item.productId} className="mb-2 flex justify-between items-center">
                  <span>{item.title} (${item.price})</span>
                  <input
                    type="number"
                    value={item.quantity}
                    min={1}
                    onChange={e => dispatch(updateQuantity({ productId: item.productId, quantity: Number(e.target.value) }))}
                    className="w-16 border rounded mx-2"
                  />
                  <button className="bg-red-500 text-white px-2 py-1 rounded" onClick={() => dispatch(removeFromCart(item.productId))}>Remove</button>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <p className="font-bold">Total: ${total}</p>
              <button className="bg-blue-500 text-white px-4 py-2 rounded mt-2" onClick={() => dispatch(clearCart())}>Clear Cart</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
