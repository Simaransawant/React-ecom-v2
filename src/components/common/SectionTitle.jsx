export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-semibold">{title}</h2>
      {subtitle ? <p className="text-sm text-[var(--color-text-secondary)]">{subtitle}</p> : null}
    </div>
  );
}
