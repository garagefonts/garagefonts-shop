// Inventory and product config.
// Update stock counts here as you sell, or wire this up to a database later.

export const PRODUCT = {
  name: "GarageFonts Logo Tee",
  description:
    "The GarageFonts Logo Tee pairs a clean typographic aesthetic with a classic unisex silhouette. Printed on a soft black cotton tee, the shirt features the recently updated GarageFonts logo set in Pieter van Rosmalen's monospaced Whale typeface, in crisp white and vibrant yellow across the chest.",
  price: 32.0,
  images: ["/gf-logo-tee-a.png", "/gf-logo-tee.png"],
};

export const SIZES = [
  { label: "XS", value: "XS", stock: 1 },
  { label: "S", value: "SM", stock: 3 },
  { label: "M", value: "MD", stock: 5 },
  { label: "L", value: "LG", stock: 3 },
];

// Returns stock count for a given size value
export function getStock(sizeValue) {
  const size = SIZES.find((s) => s.value === sizeValue);
  return size ? size.stock : 0;
}
