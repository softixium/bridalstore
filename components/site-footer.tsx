import Link from "next/link";

const directions = "https://www.google.com/maps/dir/?api=1&destination=24.859854,67.0727787";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><Link href="/" className="wordmark wordmark-footer"><span className="wordmark-seal">P</span><span className="wordmark-copy"><strong>THE BRIDE’S PRIDE</strong><small>BRIDAL RENTALS · KARACHI</small></span></Link><p>Find the look you’ll remember.</p></div>
      <div className="footer-column"><strong>EXPLORE</strong><Link href="/collections">The collection</Link><Link href="/#how-it-works">How rental works</Link><Link href="/cart">Your bag</Link></div>
      <div className="footer-column"><strong>ORDER SUPPORT</strong><Link href="/track-order">Track an order</Link><Link href="/checkout">Rental request</Link><a href={directions} target="_blank" rel="noreferrer">Visit the studio ↗</a></div>
      <div className="footer-column"><strong>THE BRIDE’S PRIDE</strong><span>Bridal dresses on rent</span><span>Karachi, Pakistan</span><Link href="/#visit">Location &amp; directions</Link></div>
    </div>
    <div className="footer-bottom"><span>© 2026 The Bride’s Pride. All rights reserved.</span><span>Made for your moment <i>✳</i></span></div>
  </footer>;
}
