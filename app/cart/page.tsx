"use client";
import Image from 'next/image';
import Link from 'next/link';
import QuantitySelector from '@/components/QuantitySelector';
import { useCart } from '@/lib/cart-context';

export default function CartPage() {
  const { items, setQty, remove, total } = useCart();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Your Cart</h1>

      {items.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="mb-4">Your cart is empty.</p>
          <Link className="btn" href="/products">Browse products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="card p-4 flex items-center gap-4">
                <div className="relative h-20 w-20 bg-gray-50 rounded-md overflow-hidden">
                  <Image src={product.image} alt={product.name} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{product.name}</div>
                  <div className="text-sm text-gray-500">${product.price.toFixed(2)}</div>
                </div>
                <QuantitySelector value={quantity} onChange={(v) => setQty(product.id, v)} />
                <button className="btn-outline" onClick={() => remove(product.id)}>Remove</button>
              </div>
            ))}
          </div>
          <div className="lg:col-span-1">
            <div className="card p-6 space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold">${total.toFixed(2)}</span>
              </div>
              <button className="btn w-full">Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
