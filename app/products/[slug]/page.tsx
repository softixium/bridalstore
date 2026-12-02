import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { products, getProductBySlug } from "@/lib/catalog";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return { title: product ? `${product.name} | The Bride’s Pride` : "Look not found | The Bride’s Pride" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return <main className="subpage product-page">
    <div className="page-kicker" data-reveal><span>{product.event.toUpperCase()} EDIT</span><Link href="/collections">All bridal looks /</Link></div>
    <section className="product-detail section-shell" data-reveal>
      <div className="product-detail-image"><img src={product.image} alt={`${product.name} bridal look`} /></div>
      <div className="product-detail-copy"><p className="eyebrow"><span /> {product.event.toUpperCase()} · RENTAL LOOK</p><h1>{product.name}</h1><p className="product-tone">{product.tone}</p><p className="product-description">{product.description} Share your event date and our team will confirm availability, rental quote and fitting details.</p><div className="product-facts">{product.details.map((detail) => <div key={detail}><span>✦</span>{detail}</div>)}</div><AddToCartButton slug={product.slug} /><p className="product-fineprint">No payment is collected with this request. Payment is arranged after the store confirms availability.</p><Link className="text-link" href="/track-order">Already placed a request? Track it <span>→</span></Link></div>
    </section>
    <section className="product-help section-shell" data-reveal><h2>Need help choosing?</h2><p>Add the look to your bag and tell us about your event. We’ll confirm the details with you.</p><Link className="text-link" href="/collections">Explore more looks <span>→</span></Link></section>
  </main>;
}
