'use client';

import Button from '@/components/common/Button';
import { formatPrice } from '@/utils/formatPrice';
import { useCart } from '@/hooks/useCart';

export default function ProductInfo({ product }) {
  const { addToCart } = useCart();
  return (
    <div>
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="mt-4 text-[var(--color-text-secondary)]">{product.description}</p>
      <p className="mt-4 text-2xl font-semibold">{formatPrice(product.price)}</p>
      <Button className="mt-6" onClick={() => addToCart(product)}>Add to cart</Button>
    </div>
  );
}
