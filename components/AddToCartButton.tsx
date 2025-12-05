"use client";
import { useState } from 'react';
import { useCart } from '@/lib/cart-context';
import type { Product } from '@/lib/types';

export default function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="flex items-center gap-3">
      <div className="inline-flex items-center rounded-md border">
        <button className="px-3 py-2" onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
        <span className="px-4 py-2 min-w-10 text-center">{qty}</span>
        <button className="px-3 py-2" onClick={() => setQty(qty + 1)}>+</button>
      </div>
      <button className="btn" onClick={() => add(product, qty)}>Add to cart</button>
    </div>
  );
}
