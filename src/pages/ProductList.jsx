import { useState } from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { instance } from '../lib/axiosInstance';
import { addToCart } from '../store/cartSlice';
import Navbar from '../components/Navbar';
import useThemeStore from '../store/useThemeStore';
import { useLanguage } from '../context/LanguageContext';

export async function loader() {
  const response = await instance.get('/products');
  return response.data;
}

export function ErrorBoundary() {
  return (
    <div className='flex justify-center items-center h-screen bg-primary'>
      <div className='bg-red-100 text-red-800 p-6 rounded-lg text-center'>
        <p className='text-xl font-bold mb-2'>Failed to load products.</p>
        <p>Please try again later.</p>
      </div>
    </div>
  );
}

const ProductList = () => {
  const products = useLoaderData();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { language } = useLanguage();
  const theme = useThemeStore((state) => state.theme);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...new Set(products.map((p) => p.category))];

  const filtered = products.filter((product) => {
    const matchSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <>
      <Navbar />

      <div
        className={`p-8 min-h-screen ${
          theme === 'light' ? 'bg-[#F7F3EE]' : 'bg-gray-900 text-white'
        }`}
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <h1 className='text-2xl font-bold mb-4'>
          {language === 'en' ? 'Our Products' : 'منتجاتنا'}
        </h1>

        <input
          type='text'
          placeholder={language === 'en' ? 'Search products...' : 'ابحث عن منتج...'}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='w-full border p-2 rounded mb-4 text-black'
        />

        <div className='flex flex-wrap gap-2 mb-6'>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1 rounded-full text-sm capitalize transition ${
                selectedCategory === cat
                  ? 'bg-[#8B6F47] text-white'
                  : 'bg-white text-[#5C4033] border border-[#8B6F47] hover:bg-[#8B6F47] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {filtered.map((product) => (
            <div
              key={product.id}
              className='border rounded-lg p-4 flex flex-col items-center gap-2 bg-white cursor-pointer hover:shadow-lg transition'
              onClick={() => navigate('/product/' + product.id)}
            >
              <img
                src={product.image}
                alt={product.title}
                className='w-40 h-40 object-contain'
              />

              <p className='text-gray-500 text-xs uppercase'>{product.category}</p>

              <p className='text-center font-medium text-black'>{product.title}</p>

              <p className='font-bold text-black'>${product.price}</p>

              {product.price > 100 ? (
                <span className='bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded'>
                  {language === 'en' ? 'Premium' : 'مميز'}
                </span>
              ) : (
                <span className='bg-green-100 text-green-800 text-xs px-2 py-1 rounded'>
                  {language === 'en' ? 'Best Seller' : 'الأكثر مبيعاً'}
                </span>
              )}

              <button
                className='bg-[#635858ee] text-white px-4 py-2 rounded mt-2 hover:bg-[#8a8383ee]'
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(addToCart(product));
                }}
              >
                {language === 'en' ? 'Add To Cart' : 'أضف للسلة'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductList;