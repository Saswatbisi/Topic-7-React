import React from 'react';
import ReactDOM from 'react-dom/client';
import ReactApp from './ReactApp';
import { CartProvider } from './store/CartContext';
import './index.css';
import { BrowserRouter } from 'react-router-dom';

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <CartProvider>
          <ReactApp />
        </CartProvider>
      </BrowserRouter>
    </React.StrictMode>
  );
}
