import { notFound } from 'next/navigation';
import Image from 'next/image';
import Container from '@/components/common/Container';
import { blogService } from '@/services/blogService';

export function generateMetadata({ params }) {
  const blog = blogService.getBlogBySlug(params.slug);
  if (!blog) return { title: 'Blog not found' };
  return {
    title: blog.title,
    description: blog.excerpt,
    keywords: [blog.title, 'blog'],
    alternates: { canonical: `/blog/${blog.slug}` },
    openGraph: { title: blog.title, description: blog.excerpt, images: [blog.cover] },
    twitter: { card: 'summary_large_image', title: blog.title, description: blog.excerpt }
  };
}

export default function BlogDetailPage({ params }) {
  const blog = blogService.getBlogBySlug(params.slug);
  if (!blog) notFound();
  return (
    <Container className="max-w-3xl">
      <Image src={blog.cover} alt={blog.title} width={900} height={500} className="mb-6 rounded-xl object-cover" />
      <h1 className="text-3xl font-bold">{blog.title}</h1>
      <p className="mt-4 text-[var(--color-text-secondary)]">{blog.content}</p>
    </Container>
  );
}
