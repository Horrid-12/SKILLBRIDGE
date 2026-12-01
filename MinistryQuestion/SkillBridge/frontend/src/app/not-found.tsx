import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <p className="text-7xl font-black font-mono tracking-tight text-info mb-4">
        404
      </p>
      <h1 className="text-2xl font-bold text-ink mb-2">
        Page not found
      </h1>
      <p className="text-sm text-ink-muted max-w-md mx-auto mb-8">
        This link leads to a page that does not exist or has moved. Head back
        home to find your way.
      </p>
      <Link
        href="/"
        className="btn-glow text-sm"
      >
        Back to Home
      </Link>
    </section>
  );
}
