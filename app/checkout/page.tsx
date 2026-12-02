"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { products } from "@/lib/catalog";
import { useCart } from "@/lib/cart-context";

export default function CheckoutPage() {
  const { cart, ready, clearCart } = useCart();
  const router = useRouter();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [event, setEvent] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const lines = useMemo(() => cart.map((line) => ({ ...line, product: products.find((product) => product.slug === line.slug) })).filter((line) => line.product), [cart]);

  async function submitRequest(eventObject: FormEvent<HTMLFormElement>) {
    eventObject.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          event,
          eventDate,
          notes,
          items: lines.map(({ slug, quantity }) => ({ slug, quantity })),
        }),
      });
      const result = await response.json() as { orderId?: string; error?: string };
      if (!response.ok || !result.orderId) throw new Error(result.error || "We could not submit your request.");
      clearCart();
      router.push(`/order-confirmation/${result.orderId}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Please try again in a moment.");
      setSubmitting(false);
    }
  }

  if (!ready) return <main className="subpage"><section className="empty-cart"><p>Preparing checkout…</p></section></main>;
  if (lines.length === 0) return <main className="subpage"><section className="empty-cart" data-reveal><h1>Your bag is empty.</h1><p>Add a bridal look before submitting a rental request.</p><Link className="button button-dark" href="/collections">Browse the collection <span>→</span></Link></section></main>;

  return <main className="subpage checkout-page">
    <div className="page-kicker" data-reveal><span>RENTAL REQUEST</span><Link href="/cart">Back to your bag /</Link></div>
    <section className="subpage-heading" data-reveal><p className="eyebrow"><span /> THE NEXT STEP</p><h1>Tell us about your <em>celebration.</em></h1><p>Send a request first. The Bride’s Pride will confirm date availability, fitting details and your rental quote before payment is arranged.</p></section>
    <section className="checkout-layout section-shell" data-reveal>
      <form className="checkout-form" onSubmit={submitRequest}>
        <div className="form-section-title"><span>01</span><div><h2>Your details</h2><p>We’ll use these details to follow up about your request.</p></div></div>
        <label>Full name<input required minLength={2} maxLength={80} value={customerName} onChange={(e) => setCustomerName(e.target.value)} autoComplete="name" placeholder="Your name" /></label>
        <label>Phone number<input required type="tel" minLength={7} maxLength={24} value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} autoComplete="tel" placeholder="03xx xxxxxxx" /></label>
        <div className="form-section-title"><span>02</span><div><h2>Your event</h2><p>Tell us when you need your chosen look.</p></div></div>
        <div className="form-row"><label>Wedding event<select required value={event} onChange={(e) => setEvent(e.target.value)}><option value="">Select an event</option><option>Nikkah</option><option>Mehndi</option><option>Barat</option><option>Walima</option></select></label><label>Event date<input required type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} /></label></div>
        <label>Notes for the team<textarea maxLength={500} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Share a fitting preference, size note, or anything else that will help." rows={4} /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-dark full-button" type="submit" disabled={submitting}>{submitting ? "Sending request…" : "Submit rental request"}<span>→</span></button>
        <p className="form-privacy">No payment is collected here. Your order request is stored so you can track its status with your order ID and phone number.</p>
      </form>
      <aside className="checkout-summary"><p className="eyebrow"><span /> YOUR REQUEST</p><h2>Looks selected</h2>{lines.map(({ product, quantity }) => product && <div className="checkout-item" key={product.slug}><img src={product.image} alt="" /><div><strong>{product.name}</strong><small>{product.event} · Qty {quantity}</small></div></div>)}<div className="summary-row"><span>Rental quote</span><strong>After confirmation</strong></div><div className="payment-note"><span>♡</span><p>The team confirms availability and rental details first. Payment is arranged directly after confirmation.</p></div><Link className="summary-link" href="/cart">Edit your bag</Link></aside>
    </section>
  </main>;
}
