import { formatPrice } from '@/utils/formatPrice';

export default function CartSummary({ totals, discount = 0 }) {
  return (
    <div className="rounded-xl border bg-white p-5">
      <h3 className="mb-4 text-lg font-semibold">Order Summary</h3>
      <div className="space-y-2 text-sm">
        <p className="flex justify-between"><span>Subtotal</span><span>{formatPrice(totals.subtotal)}</span></p>
        <p className="flex justify-between"><span>Tax</span><span>{formatPrice(totals.tax)}</span></p>
        <p className="flex justify-between"><span>Shipping</span><span>{formatPrice(totals.shipping)}</span></p>
        <p className="flex justify-between"><span>Discount</span><span>-{formatPrice(discount)}</span></p>
      </div>
      <hr className="my-3" />
      <p className="flex justify-between font-semibold"><span>Total</span><span>{formatPrice(totals.total)}</span></p>
    </div>
  );
}
