"use client";
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { FiSearch } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import { products } from '@/lib/data';
import Image from 'next/image';

export default function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [term, setTerm] = useState('');
  const [focused, setFocused] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Only run on client side
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    // Prefill search from current query when on products list page only
    if (pathname === '/products') {
      setTerm(params.get('q') ?? '');
    }
  }, [pathname, params, mounted]);

  useEffect(() => {
    if (!mounted || pathname !== '/products') return;
    const handle = setTimeout(() => {
      const current = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
      if (term) current.set('q', term); else current.delete('q');
      router.push(`/products?${current.toString()}`);
    }, 350);
    return () => clearTimeout(handle);
  }, [term, pathname, router, mounted]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mounted) return;
    const next = new URLSearchParams(params?.toString() ?? '');
    if (term) next.set('q', term); else next.delete('q');
    router.push(`/products?${next.toString()}`);
  };

  const onClear = () => {
    setTerm('');
    if (!mounted) return;
    // If on products list page, just remove the query param without redirecting elsewhere
    if (pathname === '/products') {
      const next = new URLSearchParams(params?.toString() ?? '');
      next.delete('q');
      next.delete('page');
      router.push(`/products?${next.toString()}`);
    }
  };

  // Show a simple search bar during SSR
  if (!mounted) {
    return (
      <form className="flex items-center gap-3 flex-1 justify-center">
        <div className="relative flex items-center h-10 rounded-md border px-3 bg-white dark:bg-gray-800 w-full max-w-xs sm:max-w-md lg:max-w-xl">
          <FiSearch className="text-gray-500" size={18} />
          <input
            disabled
            placeholder="Search products..."
            className="px-2 py-0 leading-none outline-none bg-transparent w-full"
          />
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex items-center gap-3 flex-1 justify-center">
      <div className="relative flex items-center h-10 rounded-md border px-3 bg-white dark:bg-gray-800 w-full max-w-xs sm:max-w-md lg:max-w-xl">
        <FiSearch className="text-gray-500" size={18} />
        <input
          aria-label="Search products"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Search products..."
          className="px-2 py-0 leading-none outline-none bg-transparent w-full"
        />
        {(focused && term.trim()) && (
          <div className="absolute left-0 top-full mt-2 w-full rounded-md border bg-white shadow-lg z-20 dark:bg-gray-900 dark:border-gray-700">
            {products
              .filter(p => {
                const t = term.trim().toLowerCase();
                return (
                  p.name.toLowerCase().includes(t) ||
                  p.description.toLowerCase().includes(t) ||
                  p.category.toLowerCase().includes(t)
                );
              })
              .slice(0, 3)
              .map(p => (
                <div
                  key={p.slug}
                  className="px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    router.push(`/products/${p.slug}` as any);
                    setFocused(false);
                  }}
                >
                  <div className="flex items-center gap-3 justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <Image
                        src={p.image}
                        alt={p.name}
                        width={36}
                        height={36}
                        className="rounded object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-medium truncate">{p.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{p.category}</div>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{'$' + p.price.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            {/* No results state */}
            {products.filter(p => p.name.toLowerCase().includes(term.trim().toLowerCase()) || p.description.toLowerCase().includes(term.trim().toLowerCase()) || p.category.toLowerCase().includes(term.trim().toLowerCase())).slice(0,3).length === 0 && (
              <div className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">No results</div>
            )}
          </div>
        )}
      </div>
      {term && (
        <button type="button" className="btn-outline" onClick={onClear}>Clear</button>
      )}
      <button className="btn" type="submit">Search</button>
    </form>
  );
}
