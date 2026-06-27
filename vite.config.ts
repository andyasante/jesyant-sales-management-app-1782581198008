import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export const addProduct = (product) => {
  const products = JSON.parse(localStorage.getItem('products') || '[]');
  products.push(product);
  localStorage.setItem('products', JSON.stringify(products));
};

export const addSale = (sale) => {
  const sales = JSON.parse(localStorage.getItem('sales') || '[]');
  sales.push(sale);
  localStorage.setItem('sales', JSON.stringify(sales));
};

export default defineConfig({
  plugins: [react()],
})