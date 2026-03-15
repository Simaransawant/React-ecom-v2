import Container from '@/components/common/Container';

export default function Footer() {
  return (
    <footer className="mt-16 border-t py-10 text-sm text-[var(--color-text-secondary)]">
      <Container>© {new Date().getFullYear()} NovaStore · Built with Next.js 14</Container>
    </footer>
  );
}
