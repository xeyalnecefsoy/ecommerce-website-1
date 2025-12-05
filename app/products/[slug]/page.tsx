import ImageGallery from '@/components/ImageGallery';
import AddToCartButton from '@/components/AddToCartButton';
import { getProductBySlug, products } from '@/lib/data';
import { notFound } from 'next/navigation';
import ProductGrid from '@/components/ProductGrid';
import Link from 'next/link';
export const dynamic = 'force-dynamic';

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return notFound();

  return (
    <div className="space-y-10">
      <nav className="text-sm text-gray-500">
        <Link className="hover:text-brand" href="/products">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <ImageGallery images={product.images} />
        </div>
        <div className="space-y-4">
          <div className="text-sm text-gray-500">{product.category}</div>
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <div className="text-brand text-2xl font-bold">${product.price.toFixed(2)}</div>
          <p className="text-gray-700 leading-relaxed">{product.description}</p>
          <div className="rounded-lg bg-brand/5 p-4 text-sm text-gray-700">
            <div className="font-medium mb-1">Why you’ll love it</div>
            <ul className="list-disc pl-5 space-y-1">
              <li>Clean, modern look with subtle orange accents</li>
              <li>Built for everyday comfort and durability</li>
              <li>Pairs well with minimalist wardrobes</li>
            </ul>
          </div>
          <AddToCartButton product={product} />
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Related products</h2>
        <ProductGrid products={products.filter(p => p.category === product.category && p.id !== product.id).slice(0,4)} />
      </section>
    </div>
  );
}
