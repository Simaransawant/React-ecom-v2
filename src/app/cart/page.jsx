'use client';

import Container from '@/components/common/Container';
import CartItem from '@/components/cart/CartItem';
import CartSummary from '@/components/cart/CartSummary';
import { useCart } from '@/hooks/useCart';
import { cartService } from '@/services/cartService';
import { calculateDiscount } from '@/utils/calculateDiscount';


export default function CartPage() {
  const { items, removeFromCart, updateQuantity, coupon } = useCart();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = calculateDiscount(subtotal, coupon);
  const totals = cartService.calculateTotals(items, discount);

  return (
    <Container>
      <h1 className="mb-4 text-2xl font-semibold">Cart</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">{items.map((item) => <CartItem key={item.id} item={item} onRemove={removeFromCart} onUpdate={updateQuantity} />)}</div>
        <CartSummary totals={totals} discount={discount} />
      </div>
    </Container>
  );
}
