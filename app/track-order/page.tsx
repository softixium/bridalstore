"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import type { CustomerOrder, OrderStatus } from "@/lib/order-types";

const statusLabels: Record<OrderStatus, string> = {
  request_received: "Request received",
  availability_confirmed: "Availability confirmed",
  fitting_scheduled: "Fitting scheduled",
  ready_for_pickup: "Ready for fitting / pickup",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<CustomerOrder | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function lookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);
    try {
      const url = `/api/orders/${encodeURIComponent(orderId.trim())}?phone=${encodeURIComponent(phone)}`;
      const response = await fetch(url, { cache: "no-store" });
      const result = await response.json() as { order?: CustomerOrder; error?: string };
      if (!response.ok || !result.order) throw new Error(result.error || "We could not find that request.");
      setOrder(result.order);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Please check your details and try again.");
    } finally {
      setLoading(false);
    }
  }

  return <main className="subpage tracking-page">
    <div className="page-kicker" data-reveal><span>ORDER SUPPORT</span><Link href="/">Home /</Link></div>
    <section className="track-layout section-shell">
      <div className="track-intro" data-reveal><p className="eyebrow"><span /> YOUR REQUEST, YOUR WAY</p><h1>Track your <em>bridal request.</em></h1><p>Enter the order ID from your confirmation and the phone number used at checkout to see the latest update.</p><div className="track-help"><span>✦</span><p>Need help? Keep your order ID handy when contacting The Bride’s Pride.</p></div></div>
      <div className="track-panel" data-reveal><form onSubmit={lookup}><label>Order ID<input required value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="TBP-XXXXXXXX" autoCapitalize="characters" /></label><label>Phone number<input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="The number used at checkout" /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-dark full-button" type="submit" disabled={loading}>{loading ? "Checking…" : "Check order status"}<span>→</span></button></form></div>
    </section>
    {order && <section className="tracking-result section-shell" data-reveal><div className="tracking-result-head"><div><p className="eyebrow"><span /> {order.orderId}</p><h2>{statusLabels[order.status]}</h2></div><span className={`status-pill status-${order.status}`}>{statusLabels[order.status]}</span></div><p className="tracking-note">{order.statusNote}</p><div className="tracking-details"><span>{order.event} · {new Date(`${order.eventDate}T12:00:00`).toLocaleDateString("en-PK", { day: "numeric", month: "long", year: "numeric" })}</span><span>{order.items.length} look{order.items.length === 1 ? "" : "s"} in request</span></div><ol className="status-history">{order.history.map((entry, index) => <li key={`${entry.createdAt}-${index}`} className={index === order.history.length - 1 ? "current" : ""}><span className="history-dot" /><div><strong>{statusLabels[entry.status]}</strong><p>{entry.note}</p><small>{new Date(entry.createdAt).toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" })}</small></div></li>)}</ol></section>}
  </main>;
}
