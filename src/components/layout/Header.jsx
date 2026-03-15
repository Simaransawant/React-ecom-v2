'use client';

import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import Container from '@/components/common/Container';

export default function Header() {
  const { items } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-bold text-primary">NovaStore</Link>
        <nav className="hidden gap-5 text-sm md:flex">
          <Link href="/shop">Shop</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/orders">Orders</Link>
        </nav>
        <Link href="/cart" className="text-sm font-medium">Cart ({items.length})</Link>
      </Container>
    </header>
  );
}
