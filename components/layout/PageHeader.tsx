import type { ReactNode } from "react";

export function PageHeader({
  label,
  title,
  intro,
  meta,
}: {
  label: string;
  title: ReactNode;
  intro?: string;
  meta?: { label: string; value: string }[];
}) {
  return (
    <header className="relative mx-auto w-full max-w-[1440px] px-5 pt-36 pb-14 sm:px-8 sm:pt-44">
      <div className="flex items-center gap-3">
        <span className="size-1.5 rounded-full bg-accent" aria-hidden />
        <span className="mono-label">{label}</span>
      </div>
      <h1 className="display mt-6 max-w-4xl text-[clamp(2.2rem,5.6vw,4.6rem)]">{title}</h1>
      {intro && (
        <p className="mt-7 max-w-2xl text-[15.5px] leading-relaxed text-muted balance">{intro}</p>
      )}
      {meta && meta.length > 0 && (
        <dl className="mt-12 grid grid-cols-2 gap-y-6 border-t border-line pt-7 sm:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="mono-label !text-[9px]">{item.label}</dt>
              <dd className="mt-1.5 text-[13px] font-medium tracking-tight">{item.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  );
}
