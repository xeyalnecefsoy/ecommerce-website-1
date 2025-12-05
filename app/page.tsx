import { Suspense } from 'react';
import Hero from '@/components/Hero';
import HomeContent from '@/components/HomeContent';

export default function HomePage() {
  return (
    <div className="space-y-10">
      <Hero />
      <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
        <HomeContent />
      </Suspense>
    </div>
  );
}
