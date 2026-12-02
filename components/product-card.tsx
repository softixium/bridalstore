import Link from "next/link";
import type { BridalProduct } from "@/lib/catalog";
import { AddToCartButton } from "@/components/add-to-cart-button";

export function ProductCard({ product, index = 0 }: { product: BridalProduct; index?: number }) {
  return <article className="look-card commerce-card" data-reveal>
    <Link className="look-photo" href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
      <img src={product.image} alt={`${product.event} bridal look in ${product.tone.toLowerCase()}`} loading="lazy" />
      <span className="look-index">0{index + 1}</span>
    </Link>
    <div className="look-meta"><span>{product.event.toUpperCase()}</span><span>{product.tone}</span></div>
    <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
    <p className="look-description">{product.description}</p>
    <div className="look-bottom"><span>Rental quote on request</span><AddToCartButton slug={product.slug} className="text-button" /></div>
  </article>;
}
