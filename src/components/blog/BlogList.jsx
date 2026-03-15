import BlogCard from '@/components/blog/BlogCard';

export default function BlogList({ blogs }) {
  return <div className="grid gap-5 md:grid-cols-2">{blogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)}</div>;
}
