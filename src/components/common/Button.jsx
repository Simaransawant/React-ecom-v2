export default function Button({ children, className = '', variant = 'primary', ...props }) {
  const variants = {
    primary: 'bg-primary text-white hover:opacity-90',
    outline: 'border border-[var(--color-border)] text-[var(--color-text-primary)]',
    ghost: 'text-primary'
  };
  return (
    <button className={`rounded-md px-4 py-2 text-sm font-medium transition ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
