import { Routes, Route } from 'react-router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { HomePage } from './Pages/Home/HomePage';
import { CheckoutPage } from './Pages/Checkout/CheckoutPage'
import { OrdersPage } from './Pages/orders/OrdersPage';
import { TrackingPage } from './Pages/TrackingPage';
import { NotFoundPage } from './Pages/NotFoundPage';
import './App.css'
import { API_URL } from './config';

window.axios = axios;
function App() {
  const [cartItems, setCartItems] = useState([]);
  const loadCart = async () => {
      const response = await axios.get(`${API_URL}/api/cart-items?expand=product`)
      setCartItems(response.data);
    };

  useEffect(() => {
    
    loadCart();

  }, []);



  return (
    <Routes>
      {/* cartItems - prop */}
      <Route index element={<HomePage cart={cartItems} loadCart = {loadCart}/>} />
      <Route path="checkout" element={<CheckoutPage cart={cartItems} loadCart = {loadCart}/>} />
      <Route path="orders" element={<OrdersPage cart={cartItems} loadCart = {loadCart} />} />
      <Route path="tracking/:orderId/:productId" element={<TrackingPage cart ={cartItems} />} />
      <Route path="*" element={<NotFoundPage cart ={cartItems}/>} />

    </Routes>




  )
}

export default App
