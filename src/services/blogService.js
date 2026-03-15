import blogs from '@/data/blogs.json';

export const blogService = {
  getBlogs() {
    return blogs;
  },
  getBlogBySlug(slug) {
    return blogs.find((blog) => blog.slug === slug);
  }
};
