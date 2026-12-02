import { products, type BridalProduct } from "@/lib/catalog";
import { createOrder } from "@/lib/order-store";
import type { OrderLine } from "@/lib/order-types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowedEvents = new Set(["Nikkah", "Mehndi", "Barat", "Walima"]);

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const customerName = typeof body.customerName === "string" ? body.customerName.trim() : "";
    const customerPhone = typeof body.customerPhone === "string" ? body.customerPhone.trim() : "";
    const event = typeof body.event === "string" ? body.event : "";
    const eventDate = typeof body.eventDate === "string" ? body.eventDate : "";
    const notes = typeof body.notes === "string" ? body.notes.trim().slice(0, 500) : "";

    if (customerName.length < 2 || customerName.length > 80) return Response.json({ error: "Enter a name between 2 and 80 characters." }, { status: 400 });
    const phoneDigits = customerPhone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) return Response.json({ error: "Enter a valid phone number." }, { status: 400 });
    if (!allowedEvents.has(event)) return Response.json({ error: "Choose a wedding event." }, { status: 400 });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate) || Number.isNaN(Date.parse(eventDate))) return Response.json({ error: "Choose a valid event date." }, { status: 400 });
    if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 10) return Response.json({ error: "Your bag must contain 1 to 10 looks." }, { status: 400 });

    const items: OrderLine[] = [];
    for (const raw of body.items) {
      const line = raw as { slug?: unknown; quantity?: unknown };
      const slug = typeof line.slug === "string" ? line.slug : "";
      const quantity = Number(line.quantity);
      const product = products.find((item: BridalProduct) => item.slug === slug);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
        return Response.json({ error: "One of the selected looks could not be verified." }, { status: 400 });
      }
      items.push({ slug: product.slug, name: product.name, quantity, image: product.image });
    }

    const order = createOrder({ customerName, customerPhone: phoneDigits, event, eventDate, notes, items });
    return Response.json({ orderId: order.orderId, status: order.status }, { status: 201 });
  } catch {
    return Response.json({ error: "We could not save your request right now. Please try again." }, { status: 500 });
  }
}
