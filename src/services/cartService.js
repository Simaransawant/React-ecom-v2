export const cartService = {
  calculateTotals(items, discountAmount = 0) {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    const shipping = subtotal > 100 ? 0 : 9.99;
    const total = Math.max(subtotal + tax + shipping - discountAmount, 0);
    return { subtotal, tax, shipping, total };
  }
};
