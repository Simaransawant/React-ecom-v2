import { cartService } from '@/services/cartService';

test('calculates totals with shipping and tax', () => {
  const totals = cartService.calculateTotals([{ price: 50, quantity: 1 }], 0);
  expect(totals.subtotal).toBe(50);
  expect(totals.tax).toBeCloseTo(4);
  expect(totals.shipping).toBeCloseTo(9.99);
});
