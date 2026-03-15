import Link from 'next/link';
import Container from '@/components/common/Container';
import OrderStatus from '@/components/order/OrderStatus';
import { orderService } from '@/services/orderService';

export const metadata = { title: 'Orders', description: 'View placed orders.', alternates: { canonical: '/orders' } };

export default function OrdersPage() {
  const orders = orderService.getOrders();
  return (
    <Container>
      <h1 className="mb-4 text-2xl font-semibold">Orders</h1>
      <div className="space-y-3">{orders.map((order) => <Link key={order.orderId} href={`/orders/${order.orderId}`} className="block rounded-xl border bg-white p-4"><div className="flex items-center justify-between"><strong>{order.orderId}</strong><OrderStatus status={order.orderStatus} /></div><p className="mt-1 text-sm text-[var(--color-text-secondary)]">{order.email}</p></Link>)}</div>
    </Container>
  );
}
