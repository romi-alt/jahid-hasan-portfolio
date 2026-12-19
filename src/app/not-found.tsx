import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label label-plain">404</p>
      <h1 className="mt-4 text-title text-ink">This page could not be found.</h1>
      <p className="mt-5 max-w-xl text-lg text-muted">The link may be out of date. You can return to the start or go straight to the research overview.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-dark">Back to home</Link>
        <Link href="/research/" className="btn btn-outline">View research</Link>
      </div>
    </section>
  );
}
