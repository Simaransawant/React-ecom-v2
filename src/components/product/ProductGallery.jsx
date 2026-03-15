import Image from 'next/image';

export default function ProductGallery({ product }) {
  return <Image src={product.image} alt={product.name} width={800} height={600} className="w-full rounded-xl object-cover" priority />;
}
