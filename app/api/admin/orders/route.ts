import { isStoreAdmin } from "@/lib/admin-auth";
import { listAdminOrders } from "@/lib/order-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!process.env.STORE_ADMIN_KEY) return Response.json({ error: "Admin access is not configured." }, { status: 503 });
  if (!isStoreAdmin(request)) return Response.json({ error: "The admin key is incorrect." }, { status: 401 });
  return Response.json({ orders: listAdminOrders() });
}
