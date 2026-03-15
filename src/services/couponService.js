import coupons from '@/data/coupons.json';

const usageMap = new Map();

export const couponService = {
  validateCoupon(code) {
    const coupon = coupons.find((item) => item.code.toUpperCase() === code.toUpperCase());
    if (!coupon) return { valid: false, message: 'Coupon not found.' };
    if (new Date(coupon.expiryDate) < new Date()) return { valid: false, message: 'Coupon expired.' };
    const used = usageMap.get(coupon.code) || 0;
    if (used >= coupon.usageLimit) return { valid: false, message: 'Coupon usage limit reached.' };
    return { valid: true, coupon };
  },
  markUsed(code) {
    const used = usageMap.get(code) || 0;
    usageMap.set(code, used + 1);
  }
};
