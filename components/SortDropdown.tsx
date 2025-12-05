"use client";
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export default function SortDropdown() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const onChange = (value: string) => {
    const next = new URLSearchParams(params.toString());
    if (!value) next.delete('sort'); else next.set('sort', value);
    router.push(`${pathname}?${next.toString()}` as any);
  };

  return (
    <select
      className="rounded-md border px-3 py-2 h-10 text-sm font-sans bg-white text-gray-900 border-gray-200 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 appearance-none"
      defaultValue={params.get('sort') ?? ''}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Sort</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
      <option value="name-asc">Name: A-Z</option>
      <option value="name-desc">Name: Z-A</option>
    </select>
  );
}
