import { Link } from 'react-router';
import { useSelector } from 'react-redux';
import useThemeStore from '../store/useThemeStore';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const { language, toggleLanguage } = useLanguage();

  return (
    <nav className='bg-[#E8DCCB] border-b border-[#D4C3AE] px-8 py-4 flex justify-between items-center'>
      <h1 className='text-2xl font-bold text-[#5C4033]'>
        {language === 'en' ? 'Store' : 'المتجر'}
      </h1>

      <div className='flex items-center gap-4'>
        <span className='font-medium text-[#5C4033]'>
          {language === 'en' ? 'Welcome' : 'مرحباً'}
        </span>

        <Link to='/' className='text-[#5C4033] font-medium hover:text-[#8B6F47] transition'>
          {language === 'en' ? 'Home' : 'الرئيسية'}
        </Link>

        <Link to='/register' className='text-[#5C4033] font-medium hover:text-[#8B6F47] transition'>
          {language === 'en' ? 'Register' : 'تسجيل'}
        </Link>

        <Link to='/cart' className='bg-[#8B6F47] text-white px-4 py-2 rounded-lg hover:bg-[#6F5636] transition'>
          {language === 'en' ? `Cart (${cartItems.length})` : `السلة (${cartItems.length})`}
        </Link>

        <button
          onClick={toggleTheme}
          className='bg-white text-[#5C4033] px-4 py-2 rounded-lg border border-[#D4C3AE] hover:bg-gray-100 transition'
        >
          {theme === 'light' ? ' Dark' : ' Light'}
        </button>

        <button
          onClick={toggleLanguage}
          className='bg-[#5C4033] text-white px-4 py-2 rounded-lg hover:bg-[#8B6F47] transition'
        >
          {language === 'en' ? 'AR' : 'EN'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;