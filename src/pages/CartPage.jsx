import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart } from '../store/cartSlice';

import Navbar from '../components/Navbar';
import useThemeStore from '../store/useThemeStore';

const CartPage = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  const theme = useThemeStore((state) => state.theme);

  return (
    <>
      <Navbar />

      <div
        className={`p-8 min-h-screen ${
          theme === 'light'
            ? 'bg-[#F7F3EE]'
            : 'bg-gray-900 text-white'
        }`}
      >
        <h1 className='text-3xl font-bold mb-6'>
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className='bg-white rounded-xl p-6 shadow text-black'>
            <p>Your cart is empty.</p>
          </div>
        ) : (
          <div className='grid gap-4'>
            {cartItems.map((product, index) => (
              <div
                key={index}
                className='bg-white rounded-xl p-4 shadow flex items-center gap-4'
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className='w-20 h-20 object-contain'
                />

                <div className='flex-1'>
                  <h2 className='font-semibold text-black'>
                    {product.title}
                  </h2>

                  <p className='text-gray-600'>
                    ${product.price}
                  </p>
                </div>

                <button
                  onClick={() =>
                    dispatch(removeFromCart(product.id))
                  }
                  className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600'
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default CartPage;