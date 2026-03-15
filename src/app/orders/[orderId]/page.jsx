import { notFound } from 'next/navigation';
import Container from '@/components/common/Container';
import OrderStatus from '@/components/order/OrderStatus';
import OrderTimeline from '@/components/order/OrderTimeline';
import { orderService } from '@/services/orderService';

export default function OrderDetailPage({ params }) {
  const order = orderService.getOrderById(params.orderId);
  if (!order) notFound();
  return (
    <Container>
      <h1 className="mb-4 text-2xl font-semibold">Order {order.orderId}</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border bg-white p-5"><p className="mb-2">Status: <OrderStatus status={order.orderStatus} /></p><p className="text-sm">Tracking: {order.trackingToken}</p><p className="text-sm">Shipping: {order.shippingAddress}</p></section>
        <section className="rounded-xl border bg-white p-5"><OrderTimeline status={order.orderStatus} /></section>
      </div>
    </Container>
  );
}
