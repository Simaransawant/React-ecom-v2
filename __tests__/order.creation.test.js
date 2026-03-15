import { orderService } from '@/services/orderService';

test('creates order with generated id and tracking token', () => {
  const order = orderService.createOrder({ email: 'demo@test.com', items: [], paymentMethod: 'COD' });
  expect(order.orderId).toMatch(/^ORD-/);
  expect(order.trackingToken).toMatch(/^TRK-/);
});
