import type { ReactNode } from "react";

function inline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((chunk, index) => {
    if (chunk.startsWith("**") && chunk.endsWith("**")) {
      return (
        <strong key={`${keyPrefix}-b${index}`} className="font-semibold text-fg">
          {chunk.slice(2, -2)}
        </strong>
      );
    }
    return <span key={`${keyPrefix}-t${index}`}>{chunk}</span>;
  });
}

/** Minimal rich-text renderer: paragraphs, `## ` headings and `- ` lists. */
export function RichText({ body }: { body: string }) {
  const blocks = body.split("\n").filter((line) => line.trim().length > 0);

  return (
    <div className="space-y-5">
      {blocks.map((line, index) => {
        const key = `block-${index}`;
        if (line.startsWith("## ")) {
          return (
            <h2 key={key} className="headline pt-4 text-[clamp(1.25rem,2.4vw,1.75rem)]">
              {line.slice(3)}
            </h2>
          );
        }
        if (line.startsWith("- ")) {
          return (
            <ul key={key} className="space-y-2 pl-1">
              <li className="flex gap-3 text-[15px] leading-relaxed text-muted">
                <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
                <span>{inline(line.slice(2), key)}</span>
              </li>
            </ul>
          );
        }
        return (
          <p key={key} className="text-[15px] leading-relaxed text-muted">
            {inline(line, key)}
          </p>
        );
      })}
    </div>
  );
}
