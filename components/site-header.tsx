"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";

const directions = "https://www.google.com/maps/dir/?api=1&destination=24.859854,67.0727787";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { itemCount, ready } = useCart();
  const close = () => setOpen(false);

  return <>
    <div className="topline"><span>BRIDAL DRESSES ON RENT</span><span className="topline-center">Your day, your story</span><a href={directions} target="_blank" rel="noreferrer">Karachi studio <span aria-hidden="true">↗</span></a></div>
    <header className="site-header">
      <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)}><span /><span /><span /></button>
      <Link href="/" className="wordmark" aria-label="The Bride's Pride home" onClick={close}><span className="wordmark-seal">P</span><span className="wordmark-copy"><strong>THE BRIDE’S PRIDE</strong><small>BRIDAL RENTALS · KARACHI</small></span></Link>
      <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        <Link href="/collections" onClick={close}>Collection</Link>
        <Link href="/#how-it-works" onClick={close}>How it works</Link>
        <Link href="/track-order" onClick={close}>Track order</Link>
      </nav>
      <div className="header-actions"><Link href="/cart" className="cart-link">Bag <span>{ready ? itemCount : 0}</span></Link><Link href="/collections" className="header-cta">Shop the edit <span aria-hidden="true">↗</span></Link></div>
    </header>
  </>;
}
