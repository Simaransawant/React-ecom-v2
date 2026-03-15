export default function SortDropdown({ value, onChange }) {
  return <select value={value} onChange={(e) => onChange(e.target.value)}><option value="featured">Featured</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option></select>;
}
