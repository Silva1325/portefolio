import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page">
      <h1>Page not found</h1>
      <p className="text-muted">There is nothing at this address.</p>
      <Link href="/" className="copy mt-8">
        Go to the homepage
      </Link>
    </main>
  );
}
