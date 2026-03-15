'use client';

import { useSearchParams } from 'next/navigation';
import Container from '@/components/common/Container';
import OrderTimeline from '@/components/order/OrderTimeline';
import { orderService } from '@/services/orderService';


export default function TrackOrderPage() {
  const token = useSearchParams().get('token');
  const order = token ? orderService.getOrderByTrackingToken(token) : null;

  return (
    <Container>
      <h1 className="mb-4 text-2xl font-semibold">Track Order</h1>
      {!token ? <p>Provide a tracking token in query params.</p> : null}
      {token && !order ? <p>Order not found.</p> : null}
      {order ? <div className="space-y-4 rounded-xl border bg-white p-5"><p>Order ID: {order.orderId}</p><p>Shipping: {order.shippingAddress}</p><ul className="list-disc pl-5">{order.items.map((i) => <li key={i.id}>{i.name} x {i.quantity}</li>)}</ul><OrderTimeline status={order.orderStatus} /></div> : null}
    </Container>
  );
}
