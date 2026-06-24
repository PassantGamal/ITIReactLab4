import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { Provider } from 'react-redux';
import RegisterPage from './pages/RegisterPage';
import './index.css';
import { LanguageProvider } from './context/LanguageContext';
import { store } from './store/store';

import ProductList, {
  loader as productsLoader,
  ErrorBoundary as ProductsError,
} from './pages/ProductList';

import ProductDetails, {
  loader as productLoader,
  ErrorBoundary as ProductError,
} from './pages/ProductDetails';

import CartPage from './pages/CartPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <ProductList />,
    loader: productsLoader,
    ErrorBoundary: ProductsError,
  },
  {
    path: '/product/:id',
    element: <ProductDetails />,
    loader: productLoader,
    ErrorBoundary: ProductError,
  },
  {
    path: '/cart',
    element: <CartPage />,
  },
  {
  path: '/register',
  element: <RegisterPage />,
}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <LanguageProvider>
        <RouterProvider router={router} />
      </LanguageProvider>
    </Provider>
  </StrictMode>
);