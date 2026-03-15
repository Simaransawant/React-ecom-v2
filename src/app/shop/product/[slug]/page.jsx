import { notFound } from 'next/navigation';
import Container from '@/components/common/Container';
import ProductGallery from '@/components/product/ProductGallery';
import ProductInfo from '@/components/product/ProductInfo';
import ReviewSection from '@/components/product/ReviewSection';
import { productService } from '@/services/productService';

export async function generateMetadata({ params }) {
  const product = productService.getProductBySlug(params.slug);
  if (!product) return { title: 'Product not found' };
  return {
    title: product.name,
    description: product.description,
    keywords: [product.name, product.category],
    alternates: { canonical: `/shop/product/${product.slug}` },
    openGraph: { title: product.name, description: product.description, images: [product.image] },
    twitter: { card: 'summary_large_image', title: product.name, description: product.description }
  };
}

export default function ProductPage({ params }) {
  const product = productService.getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <Container>
      <div className="grid gap-8 lg:grid-cols-2">
        <ProductGallery product={product} />
        <ProductInfo product={product} />
      </div>
      <ReviewSection />
    </Container>
  );
}
