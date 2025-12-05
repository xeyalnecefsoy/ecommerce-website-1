import type { Product } from './types';

const baseProducts: Product[] = [
  {
    id: '1',
    slug: 'orange-hoodie',
    name: 'Orange Hoodie',
    description: 'Cozy fleece hoodie with vibrant orange accents.',
    price: 59.99,
    category: 'Apparel',
    image: 'https://picsum.photos/seed/hoodie/800/800',
    images: [
      'https://picsum.photos/seed/hoodie-1/1200/900',
      'https://picsum.photos/seed/hoodie-2/1200/900',
      'https://picsum.photos/seed/hoodie-3/1200/900'
    ]
  },
  {
    id: '2',
    slug: 'sleek-backpack',
    name: 'Sleek Backpack',
    description: 'Minimal backpack with bold orange pullers.',
    price: 89.00,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/backpack/800/800',
    images: [
      'https://picsum.photos/seed/backpack-1/1200/900',
      'https://picsum.photos/seed/backpack-2/1200/900'
    ]
  },
  {
    id: '3',
    slug: 'ceramic-mug',
    name: 'Ceramic Mug',
    description: 'Matte mug with orange inner glaze.',
    price: 18.50,
    category: 'Home',
    image: 'https://picsum.photos/seed/mug/800/800',
    images: [
      'https://picsum.photos/seed/mug-1/1200/900',
      'https://picsum.photos/seed/mug-2/1200/900'
    ]
  },
  {
    id: '4',
    slug: 'sport-sneakers',
    name: 'Sport Sneakers',
    description: 'Lightweight sneakers with orange highlights.',
    price: 119.99,
    category: 'Apparel',
    image: 'https://picsum.photos/seed/sneakers/800/800',
    images: [
      'https://picsum.photos/seed/sneakers-1/1200/900'
    ]
  },
  {
    id: '5',
    slug: 'linen-shirt',
    name: 'Linen Shirt',
    description: 'Breathable linen shirt with a clean, modern cut.',
    price: 49.00,
    category: 'Apparel',
    image: 'https://picsum.photos/seed/shirt/800/800',
    images: [
      'https://picsum.photos/seed/shirt-1/1200/900'
    ]
  },
  {
    id: '6',
    slug: 'wireless-earbuds',
    name: 'Wireless Earbuds',
    description: 'Compact earbuds with orange-accented case.',
    price: 79.99,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/earbuds/800/800',
    images: [
      'https://picsum.photos/seed/earbuds-1/1200/900'
    ]
  },
  {
    id: '7',
    slug: 'desk-lamp',
    name: 'Desk Lamp',
    description: 'Minimal desk lamp with warm orange hue.',
    price: 39.99,
    category: 'Home',
    image: 'https://picsum.photos/seed/lamp/800/800',
    images: [
      'https://picsum.photos/seed/lamp-1/1200/900'
    ]
  },
  {
    id: '8',
    slug: 'travel-bottle',
    name: 'Travel Bottle',
    description: 'Insulated stainless steel bottle with orange top.',
    price: 24.50,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/bottle/800/800',
    images: [
      'https://picsum.photos/seed/bottle-1/1200/900'
    ]
  },
  {
    id: '9',
    slug: 'leather-belt',
    name: 'Leather Belt',
    description: 'Premium leather belt with orange stitch detail.',
    price: 29.00,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/belt/800/800',
    images: [
      'https://picsum.photos/seed/belt-1/1200/900'
    ]
  },
  {
    id: '10',
    slug: 'throw-pillow',
    name: 'Throw Pillow',
    description: 'Soft pillow with removable orange cover.',
    price: 22.00,
    category: 'Home',
    image: 'https://picsum.photos/seed/pillow/800/800',
    images: [
      'https://picsum.photos/seed/pillow-1/1200/900'
    ]
  },
  {
    id: '11',
    slug: 'stoneware-mug',
    name: 'Stoneware Mug',
    description: 'Hand-glazed stoneware mug in warm tones.',
    price: 16.00,
    category: 'Home',
    image: 'https://picsum.photos/seed/stoneware/800/800',
    images: [
      'https://picsum.photos/seed/stoneware-1/1200/900'
    ]
  },
  {
    id: '12',
    slug: 'espresso-cups',
    name: 'Espresso Cups (Set of 2)',
    description: 'Compact cups with orange bases for a modern look.',
    price: 14.00,
    category: 'Home',
    image: 'https://picsum.photos/seed/espresso/800/800',
    images: [
      'https://picsum.photos/seed/espresso-1/1200/900'
    ]
  }
];

// Expand catalog to ~48 items for demo (unique ids/slugs, slight price variations)
export const products: Product[] = Array.from({ length: 4 }).flatMap((_, idx) =>
  baseProducts.map((p, i) => ({
    ...p,
    id: `${p.id}-${idx + 1}`,
    slug: `${p.slug}-${idx + 1}`,
    name: `${p.name} ${idx + 1}`,
    price: Math.round((p.price * (1 + (idx - 1) * 0.03 + i * 0.005)) * 100) / 100,
  }))
);

export function getProductBySlug(slug: string) {
  const s = decodeURIComponent(slug || '')
    .toLowerCase()
    .replace(/\/+$/, '')
    .trim();
  const exact = products.find((p) => p.slug.toLowerCase() === s);
  if (exact) return exact;
  const base = s.replace(/-(\d+)$/, '');
  const alt = products.find((p) => {
    const ps = p.slug.toLowerCase();
    return ps === base || ps.startsWith(base + '-');
  });
  return alt;
}
