import React, { useState } from 'react';
import { useSales } from '../hooks/useSales';
import { Product, Sale } from '../types';

export const SaleForm = () => {
  const { sales, addSale } = useSales();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);

  const handleProductChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const productId = event.target.value;
    const product = sales.find((sale) => sale.id === productId) || null;
    setSelectedProduct(product);
  };

  const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuantity(Number(event.target.value));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selectedProduct) {
      addSale({ product: selectedProduct, quantity });
      setQuantity(1);
      setSelectedProduct(null);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="product">Select Product:</label>
        <select id="product" onChange={handleProductChange} value={selectedProduct?.id || ''}>
          <option value="">--Select a product--</option>
          {sales.map((sale) => (
            <option key={sale.id} value={sale.id}>
              {sale.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="quantity">Quantity:</label>
        <input
          type="number"
          id="quantity"
          value={quantity}
          onChange={handleQuantityChange}
          min="1"
        />
      </div>
      <button type="submit">Process Sale</button>
    </form>
  );
};