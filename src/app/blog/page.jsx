import Container from '@/components/common/Container';
import BlogList from '@/components/blog/BlogList';
import { blogService } from '@/services/blogService';

export const metadata = { title: 'Blog', description: 'Commerce trends and shopping guides.', alternates: { canonical: '/blog' } };

export default function BlogPage() {
  const blogs = blogService.getBlogs();
  return <Container><h1 className="mb-4 text-2xl font-semibold">Blog</h1><BlogList blogs={blogs} /></Container>;
}
