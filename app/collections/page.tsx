import Link from "next/link";
import { CollectionBrowser } from "@/components/collection-browser";

export const metadata = { title: "Bridal Collection | The Bride’s Pride" };

export default function CollectionsPage() {
  return <main className="subpage collection-page">
    <div className="page-kicker" data-reveal><span>THE BRIDAL EDIT</span><Link href="/">Home /</Link></div>
    <section className="subpage-heading" data-reveal><p className="eyebrow"><span /> THE BRIDE’S PRIDE</p><h1>Find your <em>celebration look.</em></h1><p>Explore the edit by wedding event, save your favourites to your bag, and request availability for your date.</p></section>
    <section className="section-shell collection-section collection-page-grid"><CollectionBrowser /></section>
  </main>;
}
