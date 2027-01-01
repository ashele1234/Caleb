export function ScrollCue() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-2">
      <span className="text-[9px] font-medium tracking-[0.35em] text-white/30 uppercase">Scroll</span>
      <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/15 p-1">
        <span className="h-2 w-1 animate-bounce rounded-full bg-[#a855f7]" />
      </span>
    </div>
  );
}
