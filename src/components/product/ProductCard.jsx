'use client';

import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/common/Button';
import RatingStars from '@/components/product/RatingStars';
import { formatPrice } from '@/utils/formatPrice';
import { useCart } from '@/hooks/useCart';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="rounded-xl border bg-white p-4 shadow-sm">
      <Link href={`/shop/product/${product.slug}`}>
        <Image src={product.image} alt={product.name} width={400} height={260} className="h-48 w-full rounded-lg object-cover" />
      </Link>
      <h3 className="mt-3 font-semibold">{product.name}</h3>
      <p className="text-sm text-[var(--color-text-secondary)]">{product.category}</p>
      <div className="mt-2 flex items-center justify-between">
        <RatingStars rating={product.rating} />
        <strong>{formatPrice(product.price)}</strong>
      </div>
      <Button className="mt-3 w-full" onClick={() => addToCart(product)}>Add to cart</Button>
    </article>
  );
}
