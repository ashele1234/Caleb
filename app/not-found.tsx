import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="text-center">
        <p className="mono-label">Error 404</p>
        <h1 className="display mt-4 text-[clamp(2.4rem,8vw,5rem)]">
          Lost in
          <br />
          <span className="text-accent">the void.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-sm text-[14px] leading-relaxed text-muted">
          That page does not exist — or it moved. The work is still here though.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-fg px-5 py-3 text-[13px] font-medium text-bg"
          >
            Back home
          </Link>
          <Link
            href="/projects"
            className="rounded-full border border-line px-5 py-3 text-[13px] text-muted hover:text-fg"
          >
            See projects
          </Link>
        </div>
      </div>
    </main>
  );
}
