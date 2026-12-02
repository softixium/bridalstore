export const orderStatuses = [
  "request_received",
  "availability_confirmed",
  "fitting_scheduled",
  "ready_for_pickup",
  "completed",
  "cancelled",
] as const;

export type OrderStatus = (typeof orderStatuses)[number];

export type OrderLine = {
  slug: string;
  name: string;
  quantity: number;
  image: string;
};

export type OrderEvent = {
  status: OrderStatus;
  note: string;
  createdAt: string;
};

export type CustomerOrder = {
  orderId: string;
  customerName: string;
  event: string;
  eventDate: string;
  notes: string;
  items: OrderLine[];
  status: OrderStatus;
  statusNote: string;
  createdAt: string;
  updatedAt: string;
  history: OrderEvent[];
};

export type AdminOrder = CustomerOrder & { customerPhone: string };
