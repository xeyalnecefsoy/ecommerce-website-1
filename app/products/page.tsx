import { Suspense } from 'react';
import ProductsContent from '@/components/ProductsContent';

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="text-center py-10">Loading products...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
