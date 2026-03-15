'use client';

import { useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Container from '@/components/common/Container';
import ProductGrid from '@/components/product/ProductGrid';
import FiltersSidebar from '@/components/shop/FiltersSidebar';
import SortDropdown from '@/components/shop/SortDropdown';
import { productService } from '@/services/productService';


export default function ShopPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const search = searchParams.get('search') || '';
  const page = Number(searchParams.get('page') || 1);
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sort, setSort] = useState('featured');
  const categories = productService.getCategories();

  const productsData = useMemo(() => {
    const data = productService.getProducts({ search, page, limit: 6, category });
    const items = [...data.items];
    if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
    return { ...data, items };
  }, [search, page, category, sort]);

  const updateQuery = (next) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(next).forEach(([key, value]) => {
      if (!value) params.delete(key); else params.set(key, value);
    });
    router.push(`/shop?${params.toString()}`);
  };

  return (
    <Container>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <input defaultValue={search} onBlur={(e) => updateQuery({ search: e.target.value, page: '1' })} placeholder="Search products..." className="w-full max-w-sm" />
        <SortDropdown value={sort} onChange={setSort} />
      </div>
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <FiltersSidebar categories={categories} selected={category} onChange={(value) => { setCategory(value); updateQuery({ category: value, page: '1' }); }} />
        <div>
          <ProductGrid products={productsData.items} />
          <div className="mt-6 flex gap-2">
            <button disabled={page <= 1} className="rounded border px-3 py-1 disabled:opacity-40" onClick={() => updateQuery({ page: String(page - 1) })}>Prev</button>
            <button disabled={page >= productsData.totalPages} className="rounded border px-3 py-1 disabled:opacity-40" onClick={() => updateQuery({ page: String(page + 1) })}>Next</button>
          </div>
        </div>
      </div>
    </Container>
  );
}
