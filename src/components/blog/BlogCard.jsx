import Image from 'next/image';
import Link from 'next/link';

export default function BlogCard({ blog }) {
  return <Link href={`/blog/${blog.slug}`} className="block overflow-hidden rounded-xl border bg-white"><Image src={blog.cover} alt={blog.title} width={700} height={380} className="h-48 w-full object-cover" /><div className="p-4"><h3 className="font-semibold">{blog.title}</h3><p className="mt-1 text-sm text-[var(--color-text-secondary)]">{blog.excerpt}</p></div></Link>;
}
