'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Container from '@/components/common/Container';
import CheckoutSteps from '@/components/checkout/CheckoutSteps';
import ShippingForm from '@/components/checkout/ShippingForm';
import BillingForm from '@/components/checkout/BillingForm';
import CouponInput from '@/components/checkout/CouponInput';
import PaymentMethod from '@/components/checkout/PaymentMethod';
import OrderSummary from '@/components/checkout/OrderSummary';
import Button from '@/components/common/Button';
import { useCart } from '@/hooks/useCart';
import { cartService } from '@/services/cartService';
import { couponService } from '@/services/couponService';
import { orderService } from '@/services/orderService';
import { calculateDiscount } from '@/utils/calculateDiscount';
import { smtpService } from '@/services/email/smtpService';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, coupon, setCoupon, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ paymentMethod: 'COD' });
  const [couponMessage, setCouponMessage] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = calculateDiscount(subtotal, coupon);
  const totals = cartService.calculateTotals(items, discount);

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const applyCoupon = (code) => {
    const validation = couponService.validateCoupon(code);
    if (!validation.valid) return setCouponMessage(validation.message);
    setCoupon(validation.coupon);
    setCouponMessage('Coupon applied successfully.');
  };

  const placeOrder = async () => {
    const isGuest = !form.authenticated;
    if (isGuest && (!form.email || !form.phone)) {
      setCouponMessage('Guest checkout requires email and phone.');
      return;
    }
    const order = orderService.createOrder({
      customerName: form.customerName,
      email: form.email,
      phone: form.phone,
      items,
      shippingAddress: form.shippingAddress,
      paymentMethod: form.paymentMethod,
      couponUsed: coupon?.code || null,
      discountAmount: discount,
      totalAmount: totals.total
    });
    if (coupon?.code) couponService.markUsed(coupon.code);
    await smtpService.sendOrderConfirmationEmail(order.email, order.orderId);
    clearCart();
    router.push(`/orders/${order.orderId}`);
  };

  return (
    <Container>
      <h1 className="mb-4 text-2xl font-semibold">Checkout</h1>
      <CheckoutSteps current={step} />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4 rounded-xl border bg-white p-5">
          {step === 1 && <p>Review your cart before checkout.</p>}
          {step === 2 && <ShippingForm data={form} onChange={update} />}
          {step === 3 && <BillingForm data={form} onChange={update} />}
          {step === 4 && <CouponInput onApply={applyCoupon} message={couponMessage} />}
          {step === 5 && <PaymentMethod data={form} onChange={update} />}
          {step === 6 && <pre className="text-xs">{JSON.stringify({ form, items }, null, 2)}</pre>}
          {step === 7 && <p>Ready to confirm your order.</p>}
          <div className="flex gap-2">
            <Button variant="outline" disabled={step === 1} onClick={() => setStep((prev) => prev - 1)}>Back</Button>
            {step < 7 ? <Button onClick={() => setStep((prev) => prev + 1)}>Next</Button> : <Button onClick={placeOrder}>Place Order</Button>}
          </div>
        </div>
        <OrderSummary totals={totals} discount={discount} />
      </div>
    </Container>
  );
}
