import seedOrders from '@/data/orders.json';
import { generateOrderId } from '@/utils/generateOrderId';
import { generateTrackingToken } from '@/utils/generateTrackingToken';

let orders = [...seedOrders];

export const orderService = {
  createOrder(payload) {
    const order = {
      ...payload,
      orderId: generateOrderId(),
      trackingToken: payload.trackingToken || generateTrackingToken(),
      orderStatus: 'Pending',
      createdAt: new Date().toISOString()
    };
    orders = [order, ...orders];
    return order;
  },
  getOrders() {
    return orders;
  },
  getOrderById(orderId) {
    return orders.find((order) => order.orderId === orderId);
  },
  getOrderByTrackingToken(token) {
    return orders.find((order) => order.trackingToken === token);
  },
  cancelOrder(token) {
    const order = orders.find((item) => item.trackingToken === token);
    if (!order) return { success: false, message: 'Order not found' };
    if (!['Pending', 'Confirmed'].includes(order.orderStatus)) {
      return { success: false, message: 'Order cannot be cancelled at this stage' };
    }
    order.orderStatus = 'Cancelled';
    return { success: true, order };
  }
};
