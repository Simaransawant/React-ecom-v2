import { couponService } from '@/services/couponService';

test('validates known coupon', () => {
  const result = couponService.validateCoupon('SAVE10');
  expect(result.valid).toBe(true);
  expect(result.coupon.code).toBe('SAVE10');
});
