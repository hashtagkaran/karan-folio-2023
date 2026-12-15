// Products for the future shop. Empty for now: the Shop section shows a
// "dropping soon" state until items are added here.
export type Product = {
  slug: string;
  name: string;
  blurb: string;
  price: string; // e.g. "₹499" or "Free"
  image?: string;
  href: string; // Gumroad / checkout link
  tag?: string;
};

export const products: Product[] = [];

// Things already in the works that could become the first drops (see ventures.ts).
export const upcoming = ["Icon pack", "Figma plugins", "Figma design assets"];
