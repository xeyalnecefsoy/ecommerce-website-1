import Link from 'next/link';
import { FiCompass } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="container-padding py-16 text-center space-y-4">
      <div className="flex justify-center">
        <div className="h-16 w-16 rounded-full bg-brand/10 text-brand flex items-center justify-center">
          <FiCompass className="h-8 w-8" />
        </div>
      </div>
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-gray-600">The page you’re looking for doesn’t exist or has moved.</p>
      <div className="flex justify-center gap-3 pt-2">
        <Link href="/" className="btn">Go home</Link>
        <Link href="/products" className="btn-outline">Browse products</Link>
      </div>
    </div>
  );
}
