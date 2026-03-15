export const calculateDiscount = (subtotal, coupon) => {
  if (!coupon) return 0;
  if (coupon.discountType === 'percentage') {
    return (subtotal * coupon.discountValue) / 100;
  }
  return Math.min(coupon.discountValue, subtotal);
};
