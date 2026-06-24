import { Routes, Route } from 'react-router-dom';
import ProductList from './pages/ProductList';
import ProductDetails from './pages/ProductDetails';

function App() {
  return (
    <Routes>
      <Route path='/' element={<ProductList />} />
      <Route path='/product/:id' element={<ProductDetails />} />
       <Route path='/cart' element={<CartPage />} />
    </Routes>
  );
}

export default App;