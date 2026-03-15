import CartSummary from '@/components/cart/CartSummary';

export default function OrderSummary({ totals, discount }) {
  return <CartSummary totals={totals} discount={discount} />;
}
