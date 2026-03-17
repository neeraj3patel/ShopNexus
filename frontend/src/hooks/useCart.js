import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity, clearCart } from '../redux/cartSlice';

const useCart = () => {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();
  return {
    cart,
    addToCart: (item) => dispatch(addToCart(item)),
    removeFromCart: (id) => dispatch(removeFromCart(id)),
    updateQuantity: (payload) => dispatch(updateQuantity(payload)),
    clearCart: () => dispatch(clearCart()),
  };
};

export default useCart;
