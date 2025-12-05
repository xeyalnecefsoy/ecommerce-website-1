"use client";
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Pagination({ total, pageSize }: { total: number; pageSize: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const page = parseInt(params.get('page') || '1', 10);
  const maxPage = Math.max(1, Math.ceil(total / pageSize));

  const go = (p: number) => {
    const next = new URLSearchParams(params.toString());
    next.set('page', String(Math.min(Math.max(1, p), maxPage)));
    router.push(`${pathname}?${next.toString()}` as any);
  };

  if (maxPage <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2">
      <button className="btn-outline h-10 px-3 inline-flex items-center gap-2 disabled:opacity-50" onClick={() => go(page - 1)} disabled={page <= 1} aria-label="Previous page">
        <FiChevronLeft size={18} />
        <span className="hidden sm:inline">Prev</span>
      </button>
      <span className="text-sm">Page {page} of {maxPage}</span>
      <button className="btn-outline h-10 px-3 inline-flex items-center gap-2 disabled:opacity-50" onClick={() => go(page + 1)} disabled={page >= maxPage} aria-label="Next page">
        <span className="hidden sm:inline">Next</span>
        <FiChevronRight size={18} />
      </button>
    </div>
  );
}
