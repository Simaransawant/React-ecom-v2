export default function RatingStars({ rating }) {
  const full = Math.round(rating);
  return <div className="text-amber-400">{'★'.repeat(full)}<span className="text-slate-300">{'★'.repeat(5 - full)}</span></div>;
}
