"use client";

import { useState, type FormEvent } from "react";
import type { AdminOrder, OrderStatus } from "@/lib/order-types";

const labels: Record<OrderStatus, string> = {
  request_received: "Request received",
  availability_confirmed: "Availability confirmed",
  fitting_scheduled: "Fitting scheduled",
  ready_for_pickup: "Ready for fitting / pickup",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function AdminOrdersPage() {
  const [key, setKey] = useState("");
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  async function loadOrders(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/orders", { headers: { "x-store-admin-key": key }, cache: "no-store" });
      const result = await response.json() as { orders?: AdminOrder[]; error?: string };
      if (!response.ok) throw new Error(result.error || "Could not load order requests.");
      setOrders(result.orders || []);
      setLoaded(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load order requests.");
      setLoaded(false);
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(orderId: string, status: OrderStatus) {
    setError("");
    try {
      const response = await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-store-admin-key": key },
        body: JSON.stringify({ status, note: labels[status] }),
      });
      const result = await response.json() as { order?: AdminOrder; error?: string };
      if (!response.ok || !result.order) throw new Error(result.error || "Could not update the request.");
      setOrders((current) => current.map((order) => order.orderId === orderId ? result.order! : order));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update the request.");
    }
  }

  return <main className="subpage admin-page">
    <div className="page-kicker" data-reveal><span>PRIVATE STORE TOOLS</span><span>THE BRIDE’S PRIDE</span></div>
    <section className="subpage-heading" data-reveal><p className="eyebrow"><span /> ORDER MANAGEMENT</p><h1>Rental <em>requests.</em></h1><p>Enter the store admin key to view customer requests and update their tracking status.</p></section>
    {!loaded && <form className="admin-login" onSubmit={loadOrders} data-reveal><label>Store admin key<input type="password" required value={key} onChange={(e) => setKey(e.target.value)} autoComplete="current-password" /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark" disabled={loading}>{loading ? "Checking…" : "Open requests"}<span>→</span></button><p>The key is sent only to this site’s server and is not saved in the browser.</p></form>}
    {loaded && <section className="admin-orders section-shell" data-reveal><div className="admin-toolbar"><h2>{orders.length} request{orders.length === 1 ? "" : "s"}</h2><button className="text-button" type="button" onClick={() => loadOrders()} disabled={loading}>Refresh list ↻</button></div>{error && <p className="form-error" role="alert">{error}</p>}{orders.length === 0 ? <div className="empty-cart"><h2>No requests yet.</h2><p>New rental requests will appear here.</p></div> : orders.map((order) => <article className="admin-order-card" key={order.orderId}><div className="admin-order-top"><div><p className="eyebrow"><span /> {order.orderId}</p><h3>{order.customerName}</h3><p>{order.customerPhone} · {order.event} · {order.eventDate}</p></div><span className="status-pill">{labels[order.status]}</span></div><div className="admin-order-items">{order.items.map((item) => <span key={item.slug}>{item.name} × {item.quantity}</span>)}</div>{order.notes && <p className="admin-customer-note">Customer note: {order.notes}</p>}<div className="admin-order-controls"><label>Status<select value={order.status} onChange={(e) => updateStatus(order.orderId, e.target.value as OrderStatus)}>{Object.entries(labels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><span>Updated {new Date(order.updatedAt).toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" })}</span></div></article>)}</section>}
  </main>;
}
