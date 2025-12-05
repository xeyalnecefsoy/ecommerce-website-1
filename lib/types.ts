export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: 'Apparel' | 'Accessories' | 'Home';
  image: string;
  images: string[];
};

export type CartItem = { product: Product; quantity: number };
