import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-5xl font-semibold text-teal">Page not found</h1>
      <p className="mt-4 text-lg">That page wandered off. Let&apos;s get you back on the path.</p>
      <Link href="/" className="btn btn-primary mt-8">Back home</Link>
    </div>
  );
}
