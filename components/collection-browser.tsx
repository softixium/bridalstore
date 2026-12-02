"use client";

import { useMemo, useState } from "react";
import { products } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

const events = ["All looks", "Barat", "Mehndi", "Nikkah", "Walima"] as const;
type Filter = (typeof events)[number];

export function CollectionBrowser() {
  const [active, setActive] = useState<Filter>("All looks");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) => {
    const eventMatch = active === "All looks" || product.event === active;
    const textMatch = !query || `${product.name} ${product.event} ${product.tone}`.toLowerCase().includes(query.toLowerCase());
    return eventMatch && textMatch;
  }), [active, query]);

  return <>
    <div className="collection-tools">
      <div className="event-tabs" role="tablist" aria-label="Filter by wedding event">
        {events.map((event) => <button key={event} type="button" role="tab" aria-selected={active === event} className={active === event ? "event-tab active" : "event-tab"} onClick={() => setActive(event)}>{event}</button>)}
      </div>
      <label className="collection-search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search bridal looks" aria-label="Search bridal looks" /></label>
    </div>
    <div className="look-grid">
      {filtered.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}
      {filtered.length === 0 && <p className="empty-state">No looks match that search. Try another style.</p>}
    </div>
    <p className="collection-footnote">Availability and rental quote are confirmed for your event dates.</p>
  </>;
}
