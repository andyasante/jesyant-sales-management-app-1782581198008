import React from 'react'
import { ProductList } from './components/ProductList'
import { SaleTracker } from './components/SaleTracker'

export const App = () => {
  return (
    <div>
      <h1>Sales Management App</h1>
      <ProductList />
      <SaleTracker />
    </div>
  )
}