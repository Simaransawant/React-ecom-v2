export const generateTrackingToken = () =>
  `TRK-${Math.random().toString(36).slice(2, 8).toUpperCase()}${Date.now().toString().slice(-4)}`;
