import Image from 'next/image';

export default function ImageGallery({ images }: { images: string[] }) {
  const [main, ...rest] = images;
  return (
    <div className="grid grid-cols-4 gap-3">
      <div className="col-span-4 lg:col-span-3">
        <div className="relative aspect-square bg-gray-50">
          <Image src={main} alt="Product image" fill className="object-cover" />
        </div>
      </div>
      <div className="col-span-4 lg:col-span-1 grid grid-cols-4 lg:grid-cols-1 gap-3">
        {rest.map((src, i) => (
          <div key={i} className="relative aspect-square bg-gray-50">
            <Image src={src} alt={`Thumb ${i + 1}`} fill className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
