export default function FiltersSidebar({ categories, selected, onChange }) {
  return <aside className="rounded-xl border bg-white p-4"><h3 className="mb-2 font-semibold">Category</h3><select value={selected} onChange={(e) => onChange(e.target.value)} className="w-full"><option value="">All</option>{categories.map((c) => <option key={c} value={c}>{c}</option>)}</select></aside>;
}
