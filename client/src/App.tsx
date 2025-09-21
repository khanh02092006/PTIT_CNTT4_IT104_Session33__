import React from 'react'
import './App.css'
import ListProduct from './components/listProduct'
import ShoppingCart from './components/shoppingCart'
export default function App() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Shopping Cart</h1>
      </div>
      <div className="row">
        {/* danh sach san pham */}
        <ListProduct />
        <ShoppingCart />
      </div>
    </div>

  )
}
