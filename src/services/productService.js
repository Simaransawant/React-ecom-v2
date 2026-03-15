import products from '@/data/products.json';

export const productService = {
  getProducts({ search = '', page = 1, limit = 6, category = '' } = {}) {
    const query = search.toLowerCase();
    const filtered = products.filter((product) => {
      const bySearch = !query || product.name.toLowerCase().includes(query);
      const byCategory = !category || product.category === category;
      return bySearch && byCategory;
    });
    const start = (page - 1) * limit;
    return {
      items: filtered.slice(start, start + limit),
      total: filtered.length,
      page,
      totalPages: Math.ceil(filtered.length / limit)
    };
  },
  getProductBySlug(slug) {
    return products.find((product) => product.slug === slug);
  },
  getCategories() {
    return [...new Set(products.map((product) => product.category))];
  }
};
