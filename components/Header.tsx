"use client";
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { FiSearch, FiShoppingCart, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import CategoriesMegaMenu from '@/components/CategoriesMegaMenu';
import ThemeToggle from '@/components/ThemeToggle';
import { products } from '@/lib/data';
import Image from 'next/image';

export default function Header() {
  const { items } = useCart();
  const count = items.reduce((s: number, i) => s + i.quantity, 0);
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [term, setTerm] = useState('');
  const [focused, setFocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Prefill search from current query when on products list page only
    if (pathname === '/products') {
      setTerm(params.get('q') ?? '');
    }
  }, [pathname, params]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== '/products') return;
    const handle = setTimeout(() => {
      const current = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
      if (term) current.set('q', term); else current.delete('q');
      router.push(`/products?${current.toString()}`);
    }, 350);
    return () => clearTimeout(handle);
  }, [term]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams(params?.toString() ?? '');
    if (term) next.set('q', term); else next.delete('q');
    router.push(`/products?${next.toString()}`);
  };
  const onClear = () => {
    setTerm('');
    // If on products list page, just remove the query param without redirecting elsewhere
    if (pathname === '/products') {
      const next = new URLSearchParams(params?.toString() ?? '');
      next.delete('q');
      next.delete('page');
      router.push(`/products?${next.toString()}`);
    }
  };

  return (
    <header className="border-b border-gray-200 bg-white dark:bg-gray-900">
      <div className="container-padding py-4 flex flex-wrap items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="order-1 flex items-center gap-2 shrink-0 sm:order-none">
          <span className="h-8 w-8 rounded-md bg-brand inline-block" />
          <span className="font-semibold">Orange Shop</span>
        </Link>
        <button
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="order-2 lg:hidden btn-outline h-11 w-11 inline-flex items-center justify-center"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
        <nav className="order-3 w-full sm:order-none sm:flex-1 flex items-center justify-center gap-3 sm:gap-4 text-sm">
          <div className="hidden lg:block">
            <CategoriesMegaMenu />
          </div>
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
        </nav>
        <div className="hidden lg:flex order-2 sm:order-none w-full sm:w-auto items-center justify-end gap-2 sm:gap-3 shrink-0">
          <ThemeToggle />
          <Link href="/cart" className="relative btn-outline h-10 px-3 inline-flex items-center gap-2">
            <FiShoppingCart size={18} />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="absolute -right-3 -top-2 badge">{count}</span>
            )}
          </Link>
          <Link href="/profile" className="btn-outline h-10 px-3 inline-flex items-center gap-2">
            <FiUser size={18} />
            <span className="hidden sm:inline">Profile</span>
          </Link>
        </div>
        {menuOpen && (
          <div className="w-full lg:hidden order-4 border-t pt-2 flex items-center justify-between gap-2">
            <ThemeToggle />
            <Link href="/products" onClick={() => setMenuOpen(false)} className="btn-outline h-10 px-3 inline-flex items-center gap-2">
              Browse
            </Link>
            <Link href="/cart" onClick={() => setMenuOpen(false)} className="relative btn-outline h-10 px-3 inline-flex items-center gap-2">
              <FiShoppingCart size={18} />
              <span>Cart</span>
              {count > 0 && (
                <span className="absolute -right-3 -top-2 badge">{count}</span>
              )}
            </Link>
            <Link href="/profile" onClick={() => setMenuOpen(false)} className="btn-outline h-10 px-3 inline-flex items-center gap-2">
              <FiUser size={18} />
              <span>Profile</span>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
