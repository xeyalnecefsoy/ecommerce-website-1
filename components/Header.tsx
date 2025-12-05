"use client";
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { usePathname } from 'next/navigation';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiSearch } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import CategoriesMegaMenu from '@/components/CategoriesMegaMenu';
import ThemeToggle from '@/components/ThemeToggle';

const SearchBar = dynamic(() => import('@/components/SearchBar'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center gap-3 flex-1 justify-center">
      <div className="relative flex items-center h-10 rounded-md border px-3 bg-white dark:bg-gray-800 w-full max-w-xs sm:max-w-md lg:max-w-xl">
        <FiSearch className="text-gray-500" size={18} />
        <input
          disabled
          placeholder="Search products..."
          className="px-2 py-0 leading-none outline-none bg-transparent w-full"
        />
      </div>
    </div>
  ),
});

export default function Header() {
  const { items } = useCart();
  const count = items.reduce((s: number, i) => s + i.quantity, 0);
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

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
          <SearchBar />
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
