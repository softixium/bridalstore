import { getCustomerOrder } from "@/lib/order-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  const phone = new URL(request.url).searchParams.get("phone") || "";
  const order = getCustomerOrder(orderId, phone);
  if (!order) return Response.json({ error: "We could not find an order with those details." }, { status: 404 });
  return Response.json({ order });
}
