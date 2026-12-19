import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="on-dark bg-forest-900 text-white">
      <div className="container-page flex min-h-[60vh] flex-col justify-center pb-24 pt-36">
        <p className="label label-plain text-lime">404</p>
        <h1 className="mt-4 text-title text-white">This page could not be found.</h1>
        <p className="mt-5 max-w-xl text-lg text-on-dark-muted">The link may be out of date. You can return to the start or go straight to the research overview.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-lime">Back to home</Link>
          <Link href="/research/" className="btn btn-outline-light">View research</Link>
        </div>
      </div>
    </section>
  );
}
