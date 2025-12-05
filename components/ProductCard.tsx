"use client";
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { useCart } from '@/lib/cart-context';
import { useState } from 'react';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [fav, setFav] = useState(false);

  const rating = 4; // simple static rating UI

  return (
    <div className="card overflow-hidden">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square bg-gray-50">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
      </Link>
      <div className="p-4 space-y-2">
        <div className="text-sm text-gray-500">{product.category}</div>
        <Link href={`/products/${product.slug}`} className="block">
          <h3 className="font-medium line-clamp-2">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-1 text-brand">
          {Array.from({ length: 5 }).map((_, i) => (
            <FiStar key={i} className={i < rating ? 'text-brand' : 'text-gray-300'} size={14} />
          ))}
        </div>
        <div className="flex items-center justify-between pt-1">
          <div className="font-semibold text-brand">${product.price.toFixed(2)}</div>
          <div className="flex items-center gap-2">
            <button
              aria-label="Add to cart"
              className="h-9 px-3 inline-flex items-center gap-2 rounded-md bg-brand text-white hover:opacity-90"
              onClick={() => add(product, 1)}
            >
              <FiShoppingCart size={16} />
            </button>
            <button
              aria-label="Add to favorites"
              className={`h-9 w-9 inline-flex items-center justify-center rounded-md border ${fav ? 'bg-brand/10 border-brand' : 'bg-white dark:bg-gray-800'}`}
              onClick={() => setFav((v) => !v)}
            >
              <FiHeart className={fav ? 'text-brand' : ''} size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
