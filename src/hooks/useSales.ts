import { useState, useEffect } from 'react';
import { useProducts } from './useProducts';

export const useSales = () => {
  const [sales, setSales] = useState(() => {
    const savedSales = localStorage.getItem('sales');
    return savedSales ? JSON.parse(savedSales) : [];
  });

  const { products } = useProducts();

  useEffect(() => {
    localStorage.setItem('sales', JSON.stringify(sales));
  }, [sales]);

  export const addSale = ({ productId, quantity }) => {
    const product = products.find(p => p.id === productId);
    if (product && quantity > 0) {
      const newSale = {
        id: Date.now(),
        productId: product.id,
        productName: product.name,
        quantity,
        total: product.price * quantity,
      };
      setSales(prevSales => [...prevSales, newSale]);
    }
  };

  const getTotalSales = () => {
    return sales.reduce((total, sale) => total + sale.total, 0);
  };

  return {
    sales,
    addSale,
    getTotalSales,
  };
};