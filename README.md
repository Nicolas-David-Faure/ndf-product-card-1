# NDF Product Card

A React component library for displaying product cards with CSS modules support.

## Features

- 🎨 **CSS Modules**: Scoped CSS classes to prevent style conflicts
- 🖼️ **Image Support**: Built-in image handling with fallback
- 🔢 **Counter Management**: Built-in increment/decrement functionality
- 🎯 **TypeScript**: Full TypeScript support with proper type definitions
- 📦 **Tree Shaking**: Optimized bundle size with tree shaking support

## Installation

```bash
npm install ndf-product-card-1
# or
yarn add ndf-product-card-1
```

## Usage

### Basic Usage

```tsx
import React from 'react';
import { ProductCard } from 'ndf-product-card-1';

const MyComponent = () => {
  const product = {
    id: '1',
    title: 'My Product',
    img: 'https://example.com/image.jpg',
  };

  return (
    <ProductCard product={product}>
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
```

### Using Sub-components

```tsx
import React from 'react';
import { ProductCard } from 'ndf-product-card-1';

const MyComponent = () => {
  const product = {
    id: '1',
    title: 'My Product',
    img: 'https://example.com/image.jpg',
  };

  return (
    <ProductCard product={product}>
      <ProductCard.Image />
      <ProductCard.Title />
      <ProductCard.Buttons />
    </ProductCard>
  );
};
```

## API

### ProductCard Props

| Prop | Type | Description |
|------|------|-------------|
| `product` | `Product` | Product object with id, title, and img |
| `children` | `Function` | Render function or React elements |
| `className` | `string` | Additional CSS classes |
| `style` | `CSSProperties` | Inline styles |
| `onChange` | `Function` | Callback when counter changes |
| `value` | `number` | Initial counter value |
| `initialValues` | `InitialValues` | Initial configuration |

### Product Interface

```tsx
interface Product {
  id: string;
  title: string;
  img?: string;
}
```

### Counter Handlers

The children function receives an object with:

- `count`: Current counter value
- `increaseBy`: Function to increment/decrement
- `isMaxCountReached`: Boolean indicating if max count is reached
- `product`: Product object
- `reset`: Function to reset counter
- `maxCount`: Maximum allowed count

## CSS Modules

This package uses CSS Modules to ensure style isolation. All CSS classes are automatically scoped with unique identifiers to prevent conflicts with your application's styles.

### Available Classes

- `.productCard`: Main container
- `.productImg`: Product image
- `.productTitle`: Product title
- `.buttonsContainer`: Button container
- `.buttonMinus`: Decrement button
- `.buttonAdd`: Increment button
- `.countLabel`: Counter display
- `.disabled`: Disabled state styles

## Development

### Build

```bash
npm run build
```

### Development Mode

```bash
npm start
```

### Testing

```bash
npm test
```

## License

MIT