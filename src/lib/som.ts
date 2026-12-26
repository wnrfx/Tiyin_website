/** Formats thousands of so’m: 96 is "96k", 1152 is "1.15m". */
export const som = (thousands: number) =>
  thousands < 1000 ? `${thousands}k` : `${Number((thousands / 1000).toFixed(2))}m`;
