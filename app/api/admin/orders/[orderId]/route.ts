import { isStoreAdmin } from "@/lib/admin-auth";
import { orderStatuses, type OrderStatus } from "@/lib/order-types";
import { updateOrderStatus } from "@/lib/order-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(request: Request, { params }: { params: Promise<{ orderId: string }> }) {
  if (!process.env.STORE_ADMIN_KEY) return Response.json({ error: "Admin access is not configured." }, { status: 503 });
  if (!isStoreAdmin(request)) return Response.json({ error: "The admin key is incorrect." }, { status: 401 });
  const { orderId } = await params;
  const body = await request.json() as { status?: unknown; note?: unknown };
  if (typeof body.status !== "string" || !orderStatuses.includes(body.status as OrderStatus)) {
    return Response.json({ error: "Choose a valid order status." }, { status: 400 });
  }
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 300) : "";
  const order = updateOrderStatus(orderId, body.status as OrderStatus, note || "Order status updated by The Bride’s Pride.");
  if (!order) return Response.json({ error: "Order not found." }, { status: 404 });
  return Response.json({ order });
}
