import Link from "next/link";

export default function NotFound() {
  return (
    <div className="industrial-shell py-20">
      <h1 className="text-4xl font-semibold text-navy">Page not found</h1>
      <p className="mt-4 text-muted">
        The requested page is not available. Continue to product search or
        contact us directly.
      </p>
      <div className="mt-8 flex gap-3">
        <Link className="rounded-md bg-accent-orange px-4 py-3 font-semibold text-white" href="/products">
          Products
        </Link>
        <Link className="rounded-md border border-border px-4 py-3 font-semibold text-navy" href="/contact">
          Contact
        </Link>
      </div>
    </div>
  );
}
