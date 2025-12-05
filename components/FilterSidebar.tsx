"use client";
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { products } from '@/lib/data';

const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

export default function FilterSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (!value || value === 'All') next.delete(key); else next.set(key, value);
    next.delete('page');
    router.push(`${pathname}?${next.toString()}` as any);
  };

  return (
    <aside className="space-y-6">
      <div>
        <div className="font-medium mb-2">Category</div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setParam('category', c)} className={`btn-outline text-sm ${params.get('category') === c ? 'bg-brand/10' : ''}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="font-medium mb-2">Price</div>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            defaultValue={params.get('min') ?? ''}
            onChange={(e) => setParam('min', e.target.value || null)}
            className="w-24 rounded-md border px-2 py-1 bg-white text-gray-900 border-gray-200 placeholder-gray-400 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 dark:placeholder-gray-500"
          />
          <input
            type="number"
            placeholder="Max"
            defaultValue={params.get('max') ?? ''}
            onChange={(e) => setParam('max', e.target.value || null)}
            className="w-24 rounded-md border px-2 py-1 bg-white text-gray-900 border-gray-200 placeholder-gray-400 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 dark:placeholder-gray-500"
          />
        </div>
      </div>
    </aside>
  );
}
