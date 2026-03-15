const randomChunk = () => Math.random().toString(36).substring(2, 8).toUpperCase();

export const generateOrderId = () => {
  const now = new Date();
  const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  return `ORD-${date}-${randomChunk()}`;
};
