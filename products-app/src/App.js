import ProductsPage from './front_end/pages/products';
import Homepage from './front_end/pages/homepage';
import ProductDetails from './front_end/pages/productdetails';
import ProductsHelp from './front_end/pages/products-help';
import LoginPage from './front_end/pages/login'
import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/homepage" element={<Homepage />}></Route>
          <Route path="/products" element={<ProductsPage />}></Route>
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/products-help" element={<ProductsHelp />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;