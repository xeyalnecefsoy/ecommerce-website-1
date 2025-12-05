"use client";
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { FiMenu, FiChevronRight, FiHome, FiShoppingBag, FiBox } from 'react-icons/fi';

const DATA: Array<{
  key: string;
  label: string;
  icon: React.ReactNode;
  sub: string[];
}> = [
  {
    key: 'Apparel',
    label: 'Apparel',
    icon: <FiShoppingBag className="text-brand" />,
    sub: ['Hoodies', 'Sneakers', 'Jackets', 'T-Shirts'],
  },
  {
    key: 'Accessories',
    label: 'Accessories',
    icon: <FiBox className="text-brand" />,
    sub: ['Backpacks', 'Belts', 'Hats', 'Watches'],
  },
  {
    key: 'Home',
    label: 'Home',
    icon: <FiHome className="text-brand" />,
    sub: ['Mugs', 'Decor', 'Textiles', 'Kitchen'],
  },
  // Categories align exactly with product categories
];

export default function CategoriesMegaMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(DATA[0].key);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const enterTimer = useRef<number | null>(null);
  const leaveTimer = useRef<number | null>(null);
  const router = useRouter();

  const activeItem = DATA.find((d) => d.key === active) ?? DATA[0];

  const goCategory = (cat: string) => {
    setOpen(false);
    router.push(`/products?category=${encodeURIComponent(cat)}`);
  };
  const goSub = (cat: string, sub: string) => {
    setOpen(false);
    // Use text search to match subcategory
    router.push(`/products?category=${encodeURIComponent(cat)}&q=${encodeURIComponent(sub)}`);
  };

  const scheduleOpen = () => {
    if (leaveTimer.current) {
      window.clearTimeout(leaveTimer.current);
      leaveTimer.current = null;
    }
    if (!open) {
      enterTimer.current = window.setTimeout(() => setOpen(true), 120);
    }
  };
  const scheduleClose = () => {
    if (enterTimer.current) {
      window.clearTimeout(enterTimer.current);
      enterTimer.current = null;
    }
    leaveTimer.current = window.setTimeout(() => setOpen(false), 250);
  };

  return (
    <div
      className="relative"
      onPointerEnter={scheduleOpen}
      onPointerLeave={scheduleClose}
    >
      <button
        type="button"
        className="btn-outline flex items-center gap-2"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <FiMenu />
        <span>Categories</span>
      </button>

      {open && (
        <div
          ref={panelRef}
          className="absolute left-0 top-full mt-3 z-40 w-[90vw] md:w-[900px] rounded-xl border bg-white dark:bg-gray-900 dark:border-gray-800 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-[260px_1fr]"
          onPointerEnter={scheduleOpen}
          onPointerLeave={scheduleClose}
        >
          <div className="max-h-[60vh] md:max-h-[70vh] overflow-y-auto bg-gray-50 dark:bg-gray-800 p-3">
            {DATA.map((item) => (
              <button
                key={item.key}
                onMouseEnter={() => setActive(item.key)}
                onClick={() => goCategory(item.key)}
                className={`w-full flex items-center justify-between rounded-md px-3 py-2 text-left hover:bg-white dark:hover:bg-gray-700 ${
                  active === item.key ? 'bg-white dark:bg-gray-700' : ''
                }`}
              >
                <span className="flex items-center gap-3 text-gray-900 dark:text-gray-100">
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </span>
                <FiChevronRight className="text-gray-400" />
              </button>
            ))}
          </div>
          <div className="p-5 md:p-6 min-w-[320px] text-gray-900 dark:text-gray-100">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">Subcategories</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {activeItem.sub.map((s) => (
                <button
                  key={s}
                  onClick={() => goSub(activeItem.key, s)}
                  className="rounded-md border dark:border-gray-700 px-3 py-2 text-left hover:border-brand hover:bg-brand/5 dark:hover:bg-brand/10"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
