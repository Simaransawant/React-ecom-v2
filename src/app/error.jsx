'use client';

export default function Error({ error, reset }) {
  return (
    <div className="mx-auto max-w-xl rounded-xl border bg-white p-8 text-center">
      <h2 className="text-2xl font-semibold">Something went wrong</h2>
      <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{error.message}</p>
      <button className="mt-4 rounded-md bg-primary px-4 py-2 text-white" onClick={() => reset()}>Try again</button>
    </div>
  );
}
