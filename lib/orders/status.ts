// Order statuses (must match the order_status enum in supabase/migrations). Client-safe.
export const orderStatuses = [
  { value: "new", label: "New", hint: "Sent from the website — waiting for the WhatsApp message" },
  { value: "confirmed", label: "Confirmed", hint: "Agreed with the customer" },
  { value: "making", label: "Being made", hint: "Made-to-order piece in progress" },
  { value: "ready", label: "Ready", hint: "Ready to deliver or collect" },
  { value: "delivered", label: "Delivered", hint: "Delivered and paid (cash on delivery)" },
  { value: "cancelled", label: "Cancelled", hint: "Not going ahead" },
] as const;

export type OrderStatus = (typeof orderStatuses)[number]["value"];

export const isOrderStatus = (v: unknown): v is OrderStatus => orderStatuses.some((s) => s.value === v);

export const orderReference = (number: number) => `SAR-${number}`;
