import React from 'react';
import { ProductCard } from '../src/components';

const TestComponent = () => {
  const mockProduct = {
    id: '1',
    title: 'Test Product',
    img: 'https://via.placeholder.com/150',
  };

  return (
    <ProductCard product={mockProduct}>
      {({ count, increaseBy, isMaxCountReached, product, reset, maxCount }) => (
        <div>
          <h3>{product.title}</h3>
          <p>Count: {count}</p>
          <button onClick={() => increaseBy(1)}>+</button>
          <button onClick={() => increaseBy(-1)}>-</button>
          <button onClick={reset}>Reset</button>
        </div>
      )}
    </ProductCard>
  );
};

export default TestComponent;
