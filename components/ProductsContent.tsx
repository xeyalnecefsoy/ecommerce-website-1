"use client";
import { useSearchParams } from 'next/navigation';
import FilterSidebar from '@/components/FilterSidebar';
import ProductGrid from '@/components/ProductGrid';
import SortDropdown from '@/components/SortDropdown';
import { products } from '@/lib/data';
import ActiveFilters from '@/components/ActiveFilters';

function applyFilters(searchParams: Record<string, string | string[] | undefined>) {
  let list = [...products];
  const categoryRaw = typeof searchParams.category === 'string' ? searchParams.category : undefined;
  const category = categoryRaw ? categoryRaw.trim().toLowerCase() : undefined;
  const min = typeof searchParams.min === 'string' ? parseFloat(searchParams.min) : undefined;
  const max = typeof searchParams.max === 'string' ? parseFloat(searchParams.max) : undefined;
  const sort = typeof searchParams.sort === 'string' ? searchParams.sort : undefined;
  const rawQ = searchParams.q;
  const q = typeof rawQ === 'string' ? decodeURIComponent(rawQ).trim().toLowerCase() : undefined;

  if (category && category !== 'all') {
    list = list.filter((p) => p.category.toLowerCase() === category);
  }
  if (!isNaN(min as number)) list = list.filter((p) => p.price >= (min as number));
  if (!isNaN(max as number)) list = list.filter((p) => p.price <= (max as number));
  if (q && q.length > 0) {
    const includes = (s: string) => s.toLowerCase().includes(q);
    list = list.filter((p) => includes(p.name) || includes(p.description) || includes(p.category));
  }

  switch (sort) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price); break;
    case 'price-desc':
      list.sort((a, b) => b.price - a.price); break;
    case 'name-asc':
      list.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'name-desc':
      list.sort((a, b) => b.name.localeCompare(a.name)); break;
  }

  return list;
}

export default function ProductsContent() {
  const params = useSearchParams();
  const record = Object.fromEntries(params.entries());
  const list = applyFilters(record);
  const q = record.q?.toString().trim() ?? '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-1">
        <FilterSidebar />
      </div>
      <div className="lg:col-span-3 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Products</h1>
            <div className="text-sm text-gray-500 mt-1">
              {list.length} result{list.length !== 1 ? 's' : ''}{q ? ` for "${q}"` : ''}
            </div>
          </div>
          <SortDropdown />
        </div>
        <ActiveFilters />
        {list.length === 0 ? (
          <div className="card p-8 text-center">
            <div className="text-lg font-medium">No results found</div>
            <p className="text-gray-600 mt-2">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <ProductGrid products={list} />
        )}
      </div>
    </div>
  );
}
