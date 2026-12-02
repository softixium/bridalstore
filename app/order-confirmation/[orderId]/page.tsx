import Link from "next/link";

export default async function OrderConfirmationPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return <main className="subpage confirmation-page">
    <section className="confirmation-card" data-reveal><span className="confirmation-mark">✓</span><p className="eyebrow"><span /> REQUEST RECEIVED</p><h1>We have your <em>request.</em></h1><p>The Bride’s Pride will check your event date and get back to you with availability, fitting details and a rental quote. Payment is arranged after confirmation.</p><div className="order-id-box"><small>YOUR ORDER ID</small><strong>{orderId.toUpperCase()}</strong></div><p className="confirmation-tip">Keep your order ID and the phone number you submitted. You’ll need both to track your request.</p><div className="confirmation-actions"><Link className="button button-dark" href="/track-order">Track this request <span>→</span></Link><Link className="text-link" href="/collections">Back to the collection</Link></div></section>
  </main>;
}
