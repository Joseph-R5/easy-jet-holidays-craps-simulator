import Link from "next/link";
export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6">
      <main className="flex w-full max-w-xl flex-col items-center gap-6 rounded-xl p-12 text-center shadow-sm">
        <h1 className="text-3xl font-bold text-zinc-900">Page Not Found</h1>
        <p className="text-zinc-600">
          We can’t find the page you’re looking for.
        </p>
        <Link
          href="/"
          className="rounded-md bg-orange-600 px-5 py-2 font-medium text-white hover:bg-orange-500 transition"
        >
          Back to simulator
        </Link>
      </main>
    </div>
  );
}
