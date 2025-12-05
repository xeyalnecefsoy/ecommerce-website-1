"use client";
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export default function ActiveFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const entries = Array.from(params.entries());
  const shown = entries.filter(([k, v]) => ['q', 'category', 'min', 'max', 'sort'].includes(k) && v);
  if (shown.length === 0) return null;

  const removeKey = (key: string) => {
    const next = new URLSearchParams(params.toString());
    next.delete(key);
    router.push(`${pathname}?${next.toString()}` as any);
  };
  const clearAll = () => router.push(pathname as any);

  const label = (k: string, v: string) => {
    switch (k) {
      case 'q': return `"${v}"`;
      case 'category': return `Category: ${v}`;
      case 'min': return `Min: ${v}`;
      case 'max': return `Max: ${v}`;
      case 'sort': return `Sort: ${v}`;
      default: return `${k}: ${v}`;
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {shown.map(([k, v]) => (
        <button
          key={k}
          onClick={() => removeKey(k)}
          className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-100"
        >
          <span>{label(k, v)}</span>
          <span className="text-gray-500 dark:text-gray-400">×</span>
        </button>
      ))}
      <button onClick={clearAll} className="btn-outline text-sm">Clear all</button>
    </div>
  );
}
