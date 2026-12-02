"use client";

import Link from "next/link";
import { products } from "@/lib/catalog";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { cart, ready, removeItem, setQuantity } = useCart();
  const lines = cart.map((line) => ({ line, product: products.find((product) => product.slug === line.slug) })).filter((item) => item.product);

  if (!ready) return <main className="subpage"><section className="empty-cart"><p>Loading your bag…</p></section></main>;

  return <main className="subpage cart-page">
    <div className="page-kicker" data-reveal><span>YOUR BAG</span><Link href="/collections">Continue browsing /</Link></div>
    <section className="subpage-heading" data-reveal><p className="eyebrow"><span /> YOUR CELEBRATION EDIT</p><h1>Your chosen <em>looks.</em></h1><p>Share your event details at checkout and the team will confirm availability and rental pricing.</p></section>
    {lines.length === 0 ? <section className="empty-cart" data-reveal><span className="empty-cart-mark">✳</span><h2>Your bag is waiting for a favourite.</h2><p>Explore the collection and add the looks you’d like to ask about.</p><Link className="button button-dark" href="/collections">Explore the collection <span>→</span></Link></section> :
      <section className="cart-layout section-shell" data-reveal>
        <div className="cart-lines">{lines.map(({ line, product }) => product && <article className="cart-line" key={line.slug}>
          <Link href={`/products/${product.slug}`} className="cart-line-image"><img src={product.image} alt={product.name} /></Link>
          <div className="cart-line-copy"><p className="eyebrow"><span /> {product.event.toUpperCase()}</p><h2><Link href={`/products/${product.slug}`}>{product.name}</Link></h2><p>{product.tone}</p><div className="quantity-control"><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(line.slug, line.quantity - 1)}>−</button><span>{line.quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setQuantity(line.slug, line.quantity + 1)}>+</button><button className="remove-line" type="button" onClick={() => removeItem(line.slug)}>Remove</button></div></div>
          <strong className="quote-label">Quote on request</strong>
        </article>)}</div>
        <aside className="cart-summary"><p className="eyebrow"><span /> NEXT STEP</p><h2>Request availability</h2><p>Rental pricing depends on your event date and the look you choose. The team will confirm your quote before you make any payment.</p><div className="summary-row"><span>Looks in your bag</span><strong>{lines.reduce((sum, item) => sum + item.line.quantity, 0)}</strong></div><div className="summary-row"><span>Payment today</span><strong>None</strong></div><Link className="button button-dark full-button" href="/checkout">Continue to details <span>→</span></Link><Link className="summary-link" href="/track-order">Track an existing request</Link></aside>
      </section>}
  </main>;
}
