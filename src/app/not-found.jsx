import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl rounded-xl border bg-white p-8 text-center">
      <h2 className="text-2xl font-semibold">Page not found</h2>
      <Link href="/" className="mt-4 inline-block text-primary">Back to home</Link>
    </div>
  );
}
