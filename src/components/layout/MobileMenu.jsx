import Link from 'next/link';

export default function MobileMenu() {
  return (
    <div className="fixed bottom-0 left-0 right-0 flex justify-around border-t bg-white p-3 text-sm md:hidden">
      <Link href="/">Home</Link>
      <Link href="/shop">Shop</Link>
      <Link href="/cart">Cart</Link>
    </div>
  );
}
