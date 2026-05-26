import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <p className="eyebrow">404</p>
      <h1 className="font-display font-black text-5xl mt-2">Page not found</h1>
      <p className="mt-4 text-neutral-600">The article you're looking for may have been moved or unpublished.</p>
      <Link href="/" className="mt-6 inline-block underline underline-offset-2 hover:text-accent">
        Back to the homepage →
      </Link>
    </div>
  );
}
