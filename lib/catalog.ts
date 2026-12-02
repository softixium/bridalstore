export type BridalProduct = {
  slug: string;
  name: string;
  event: "Barat" | "Mehndi" | "Nikkah" | "Walima";
  tone: string;
  image: string;
  description: string;
  details: string[];
};

export const products: BridalProduct[] = [
  {
    slug: "crimson-heirloom",
    name: "Crimson Heirloom",
    event: "Barat",
    tone: "Red · Gold embroidery",
    image: "https://images.unsplash.com/photo-1610047520958-b42ebcd2f6cb?auto=format&fit=crop&w=1200&q=85",
    description: "A timeless red bridal silhouette with heirloom-inspired detail.",
    details: ["Event: Barat", "Colour story: Red and antique gold", "Rental rate: Confirmed with your dates"],
  },
  {
    slug: "blue-hour",
    name: "The Blue Hour",
    event: "Walima",
    tone: "Blue · Antique gold",
    image: "https://images.unsplash.com/photo-1747847471528-7b95ea7a4c39?auto=format&fit=crop&w=1200&q=85",
    description: "A rich, jewel-toned look for an evening celebration.",
    details: ["Event: Walima", "Colour story: Blue and antique gold", "Rental rate: Confirmed with your dates"],
  },
  {
    slug: "rose-garden",
    name: "Rose Garden",
    event: "Nikkah",
    tone: "Rose · Soft gold",
    image: "https://images.unsplash.com/photo-1721324807072-784ab8ddf166?auto=format&fit=crop&w=1200&q=85",
    description: "Romantic embroidery and a softly layered dupatta.",
    details: ["Event: Nikkah", "Colour story: Rose and soft gold", "Rental rate: Confirmed with your dates"],
  },
  {
    slug: "mehndi-rani",
    name: "Mehndi Rani",
    event: "Mehndi",
    tone: "Ruby · Traditional handwork",
    image: "https://images.unsplash.com/photo-1721324807083-e9ddaa99310e?auto=format&fit=crop&w=1200&q=85",
    description: "A celebratory statement look with a classic finish.",
    details: ["Event: Mehndi", "Colour story: Ruby and gold", "Rental rate: Confirmed with your dates"],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
