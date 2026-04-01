import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-4 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl space-y-3">
        <span className="glass-chip inline-flex w-fit rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em] text-foreground/72">
          {eyebrow}
        </span>
        <div className="space-y-2">
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
          <p className="max-w-xl text-sm leading-7 text-foreground/68 md:text-base">{description}</p>
        </div>
      </div>
      {action}
    </div>
  );
}
