import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route, Form} from "react-router-dom";
import { CookiesProvider } from "react-cookie";
import './index.css';
import HomePage from './landing page/home/HomePage';
import Signup from './landing page/signup/SignUp';
import AboutPage from './landing page/about/AboutPage';
import ProductsPage from './landing page/products/ProductsPage';
import PricingPage from './landing page/pricing/PricingPage';
import SupportPage from './landing page/support/SupportPage';
import NotFound from './landing page/NotFound';
import Navbar from './landing page/Navbar';
import Footer from './landing page/Footer';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Navbar/>
    <Routes>
      <Route path='/' element={<HomePage/>}></Route>
      <Route path='/signup' element={<Signup/>}></Route>
      <Route path='/about' element={<AboutPage/>}></Route>
      <Route path='/product' element={<ProductsPage/>}></Route>
      <Route path='/pricing' element={<PricingPage/>}></Route>
      <Route path='/support' element={<SupportPage/>}></Route>
      <Route path='*' element={<NotFound/>}></Route>
    </Routes>
    <Footer/>
  </BrowserRouter>
);
