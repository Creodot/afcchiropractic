import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";
import { Button } from "./ui";
import type { BlogBlock } from "@/lib/blog";

/** [text](href), **bold** or _italic_. Link text may itself contain bold/italic. */
const INLINE = /\[((?:[^[\]]|\[[^\]]*\])*)\]\(([^)\s]*)\)|\*\*(.+?)\*\*|(?<![A-Za-z0-9])_(.+?)_(?![A-Za-z0-9])/g;

const linkClass = "font-medium text-red underline decoration-red/30 underline-offset-[3px] transition-colors hover:decoration-red";

function Inline({ text }: { text: string }): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = m.index;
    const [, label, href, bold, em] = m;
    if (label !== undefined) {
      const inner = <Inline text={label} />;
      out.push(
        href.startsWith("/") ? (
          <Link key={key} href={href} className={linkClass}>
            {inner}
          </Link>
        ) : (
          <a key={key} href={href} target="_blank" rel="noopener" className={linkClass}>
            {inner}
          </a>
        ),
      );
    } else if (bold !== undefined) {
      out.push(
        <strong key={key} className="font-semibold text-ink">
          <Inline text={bold} />
        </strong>,
      );
    } else {
      out.push(
        <em key={key}>
          <Inline text={em} />
        </em>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Long-form article body: headings, paragraphs, lists, figures, quotes and CTA buttons. */
export function BlogBody({ blocks }: { blocks: BlogBlock[] }) {
  // Some posts open with sub-headings before any section heading; those become h2s so no level is skipped.
  const firstH2 = blocks.findIndex((b) => b.type === "heading" && b.level !== 3);
  return (
    <div className="text-[17px] leading-[1.75] text-ink-soft lg:text-[18px]">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading": {
            if (b.level !== 3)
              return (
                <h2 key={i} data-reveal className="mt-14 mb-4 first:mt-0 text-balance text-[1.75rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink lg:text-[2.125rem]">
                  {b.text}
                </h2>
              );
            const Tag = firstH2 === -1 || i < firstH2 ? "h2" : "h3";
            return (
              <Tag key={i} data-reveal className="mt-10 mb-3 text-xl first:mt-0 font-medium leading-snug tracking-[-0.015em] text-ink lg:text-[1.375rem]">
                {b.text}
              </Tag>
            );
          }
          case "paragraph":
            return (
              <p key={i} className="mt-5 text-pretty first:mt-0">
                <Inline text={b.text} />
              </p>
            );
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag key={i} className={clsx("mt-5 space-y-2.5 pl-1", b.ordered && "list-decimal pl-6 marker:text-muted")}>
                {b.items.map((it, j) =>
                  b.ordered ? (
                    <li key={j} className="pl-1">
                      <Inline text={it} />
                    </li>
                  ) : (
                    <li key={j} className="flex items-start gap-3">
                      <span className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-red" />
                      <span>
                        <Inline text={it} />
                      </span>
                    </li>
                  ),
                )}
              </Tag>
            );
          }
          case "image":
            return (
              <figure key={i} data-reveal className="my-10">
                <Image
                  src={b.src}
                  alt={b.alt}
                  width={b.width}
                  height={b.height}
                  sizes="(min-width:1024px) 720px, 100vw"
                  className="mx-auto h-auto max-h-[640px] w-auto max-w-full rounded-2xl border border-line bg-bone-2 object-contain"
                />
                {b.caption && <figcaption className="mt-3 text-center text-sm text-muted">{b.caption}</figcaption>}
              </figure>
            );
          case "quote":
            return (
              <blockquote key={i} className="my-8 border-l-2 border-red pl-6 text-xl leading-relaxed text-ink">
                <Inline text={b.text} />
              </blockquote>
            );
          case "button": {
            const external = !b.href.startsWith("/");
            return (
              <p key={i} className="mt-8">
                <Button href={b.href} variant="outline" {...(external && { target: "_blank", rel: "noopener" })}>
                  {b.label}
                </Button>
              </p>
            );
          }
        }
      })}
    </div>
  );
}
