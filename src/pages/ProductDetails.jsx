import { useLoaderData, useNavigate } from 'react-router';
import { instance } from '../lib/axiosInstance';

import Navbar from '../components/Navbar';
import useThemeStore from '../store/useThemeStore';

export async function loader({ params }) {
  const response = await instance.get('/products/' + params.id);
  return response.data;
}

export function ErrorBoundary() {
  return (
    <div className='flex justify-center items-center h-screen bg-primary'>
      <div className='bg-red-100 text-red-800 p-6 rounded-lg text-center'>
        <p className='text-xl font-bold mb-2'>Failed to load product details.</p>
        <p>Please try again later.</p>
      </div>
    </div>
  );
}

const ProductDetails = () => {
  const product = useLoaderData();
  const navigate = useNavigate();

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
        <button
          onClick={() => navigate(-1)}
          className='mb-6 bg-white px-4 py-2 rounded hover:opacity-80 text-black'
        >
          ← Back
        </button>

        <div className='max-w-2xl mx-auto bg-white rounded-xl p-8 flex flex-col items-center gap-4'>
          <img
            src={product.image}
            alt={product.title}
            className='w-60 h-60 object-contain'
          />

          <p className='text-xs uppercase text-gray-500'>
            {product.category}
          </p>

          <h1 className='text-xl font-bold text-center text-black'>
            {product.title}
          </h1>

          <p className='text-center text-gray-600'>
            {product.description}
          </p>

          <p className='text-2xl font-bold text-black'>
            ${product.price}
          </p>

          {product.price > 100 ? (
            <span className='bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded'>
              Premium
            </span>
          ) : (
            <span className='bg-green-100 text-green-800 text-xs px-3 py-1 rounded'>
              Best Seller
            </span>
          )}

          <p className='text-sm text-gray-500'>
            ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
          </p>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;