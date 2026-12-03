import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { ChevronRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { withBasePath } from "@/lib/base-path";

const LOGOS = {
  full: { src: "/brand/afc-logo.svg", width: 219, height: 72, className: "h-10 w-auto lg:h-11" },
  mark: { src: "/brand/afc-mark.svg", width: 118, height: 43, className: "h-8 w-auto lg:h-9" },
} as const;

export function Logo({ className, mark = false, priority = false }: { className?: string; mark?: boolean; priority?: boolean }) {
  const logo = mark ? LOGOS.mark : LOGOS.full;
  return (
    <Image
      src={withBasePath(logo.src)}
      alt="AFC Physical Medicine & Chiropractic Centers"
      width={logo.width}
      height={logo.height}
      priority={priority}
      unoptimized
      className={clsx(logo.className, className)}
    />
  );
}

type BtnProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "dark" | "outline" | "light" | "ghost";
  size?: "md" | "lg";
  icon?: boolean;
};

export function Button({ variant = "primary", size = "md", icon = true, className, children, ...props }: BtnProps) {
  return (
    <Link
      {...props}
      className={twMerge(
        clsx(
          "group relative inline-flex items-center justify-center gap-1.5 rounded-[14px] font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] active:scale-[0.97]",
          size === "md" ? "h-12 px-6 text-[15px]" : "h-14 px-7 text-[16px]",
          icon && (size === "md" ? "pr-4" : "pr-5"),
          variant === "primary" &&
            "bg-red text-white shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_10px_24px_-12px_rgba(215,38,46,0.7)] hover:bg-red-deep",
          variant === "dark" && "bg-ink text-white hover:bg-ink-soft",
          variant === "outline" && "border border-ink/12 bg-white text-ink hover:border-ink/30",
          variant === "light" && "bg-white text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)] hover:bg-bone-2",
          variant === "ghost" && "text-ink hover:text-red px-0 pr-0",
          className,
        ),
      )}
    >
      {children}
      {icon && (
        <ChevronRight className="size-4 opacity-70 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5" />
      )}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
  as: Tag = "h2",
  inverted,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
  inverted?: boolean;
}) {
  return (
    <div className={clsx(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <p data-reveal className={clsx("eyebrow mb-5", inverted && "text-bone/60")}>
          {eyebrow}
        </p>
      )}
      <Tag data-split className="display text-balance text-[2.125rem] sm:text-[2.75rem] lg:text-[3.5rem]">
        {title}
      </Tag>
      {intro && (
        <p
          data-reveal
          className={clsx(
            "mt-5 max-w-xl text-pretty text-[17px] leading-relaxed",
            align === "center" && "mx-auto",
            inverted ? "text-bone/70" : "text-ink-soft",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
