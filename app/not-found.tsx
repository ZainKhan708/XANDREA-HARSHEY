import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-xandrea-ivory px-6 text-center">
      <div>
        <p className="eyebrow">Page not found</p>
        <h1 className="mx-auto max-w-2xl text-xandrea-navy">
          This page is not available.
        </h1>
        <p className="mx-auto max-w-xl text-slate-700">
          Return to Xandrea Harshey Services Inc. to explore companies,
          capabilities, and contact options.
        </p>
        <Link className="button-light mt-6 inline-block" href="/">
          Return home
        </Link>
      </div>
    </main>
  );
}
