"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";

export function AddToCartButton({ slug, className = "button button-dark" }: { slug: string; className?: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  return <button className={className} type="button" onClick={() => { addItem(slug); setAdded(true); }}>
    {added ? "Added to bag ✓" : "Add to bag"}
  </button>;
}
