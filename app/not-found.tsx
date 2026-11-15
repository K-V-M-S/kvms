import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70svh] flex-col items-center justify-center py-32 text-center">
      <p className="text-[15px] text-muted">Page not found</p>
      <h1 className="display mt-6 text-[clamp(40px,7vw,84px)] text-paper">
        This one does not exist.
      </h1>
      <p className="measure mt-6 text-[17px] text-muted">
        The page you were looking for has moved or was never here. The products
        and the rest of the site are still where you left them.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex rounded-full bg-paper px-7 py-3.5 text-[15px] font-medium text-ink"
      >
        Back to home
      </Link>
    </section>
  );
}
