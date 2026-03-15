import Link from 'next/link';
import Container from '@/components/common/Container';
import SectionTitle from '@/components/common/SectionTitle';
import ProductGrid from '@/components/product/ProductGrid';
import { productService } from '@/services/productService';

export const metadata = {
  title: 'Home',
  description: 'Discover trending products and shop modern essentials.',
  alternates: { canonical: '/' }
};

export default function HomePage() {
  const products = productService.getProducts({ limit: 3 }).items;
  return (
    <Container>
      <section className="mb-12 rounded-2xl bg-secondary p-10 text-center">
        <h1 className="text-4xl font-bold">Modern Commerce Experience</h1>
        <p className="mt-3 text-[var(--color-text-secondary)]">Fast, scalable, and built for production growth.</p>
        <Link href="/shop" className="mt-6 inline-block rounded-md bg-primary px-5 py-2 text-white">Shop now</Link>
      </section>
      <SectionTitle title="Featured Products" subtitle="Handpicked for you" />
      <ProductGrid products={products} />
    </Container>
  );
}
