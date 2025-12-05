import Link from 'next/link';
import Image from 'next/image';
import { FiArrowRight } from 'react-icons/fi';

export default function Hero() {
  return (
    <section className="-mx-4 sm:-mx-6 lg:-mx-8">
      <div className="relative h-[48vh] sm:h-[60vh] lg:h-[68vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1600&auto-format&fit=crop"
          alt="Modern shopping background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 backdrop-blur-[1px]" />
        <div className="pointer-events-none absolute -inset-16 bg-[radial-gradient(ellipse_at_top,_rgba(249,115,22,0.25),_transparent_60%)]" />
        <div className="relative z-10 h-full flex items-center">
          <div className="container-padding w-full">
            <div className="max-w-2xl text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.6)]">
              <div className="badge bg-brand text-white mb-4">New Season</div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">Elevate your everyday with orange accents</h1>
              <p className="mt-4 text-white/90 max-w-xl">Crisp, minimal designs and a smooth shopping experience. Handpicked items to refresh your style and space.</p>
              <div className="mt-6 flex gap-3">
                <Link href="/products" className="btn">
                  Shop now <FiArrowRight className="ml-2" />
                </Link>
                <Link href="#featured" className="btn-outline text-white border-white/60 hover:bg-white/10">
                  Featured
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
