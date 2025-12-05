"use client";
import { useSearchParams } from 'next/navigation';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import Pagination from '@/components/Pagination';
import { products } from '@/lib/data';

const PAGE_SIZE = 36;

export default function HomePage() {
  const params = useSearchParams();
  const page = parseInt(params.get('page') || '1', 10);
  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const pageItems = products.slice(start, end);

  return (
    <div className="space-y-10">
      <Hero />
      <section id="featured" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Popular picks</h2>
        </div>
        <ProductGrid products={pageItems} />
        <Pagination total={products.length} pageSize={PAGE_SIZE} />
      </section>
    </div>
  );
}
