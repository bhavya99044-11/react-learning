import React from 'react'
import Home from './pages/Home'
import {Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Cart from './pages/Cart'
import Products from './pages/Products'
import SingleProduct from './pages/SingleProduct'
import ErrorPage from './pages/ErrorPage'
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/about" element={<About/>}></Route>
      <Route path="/cart" element={<Cart/>}></Route>
      <Route path="/product" element={<Products/>}></Route>
      <Route path="/singleproduct/:id" element={<SingleProduct/>}></Route>
      <Route path="*" element={<ErrorPage/>}></Route>
    </Routes>
  )
}

export default App