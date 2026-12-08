import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap py-24">
      <p className="text-sm font-semibold text-muted">404</p>
      <h1 className="mt-3 text-4xl">This page doesn’t exist</h1>
      <p className="mt-5 max-w-measure text-muted">The address may be mistyped, or the page may have moved.</p>
      <p className="mt-8 flex gap-8">
        <Link href="/" className="link">Home</Link>
        <Link href="/projects/" className="link">Projects</Link>
      </p>
    </section>
  );
}
