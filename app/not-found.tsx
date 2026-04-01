import Link from "next/link";

import { GlassCard } from "@/components/ui/glass-card";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 md:px-6">
      <GlassCard className="space-y-5 p-10 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">404</p>
        <h1 className="font-display text-5xl font-semibold tracking-tight">This route dropped out of rotation</h1>
        <p className="text-sm leading-7 text-foreground/68">
          Head back to the storefront and explore the latest performance edit.
        </p>
        <div>
          <Link
            href="/"
            className="inline-flex rounded-full bg-slate-950 px-5 py-4 text-sm font-medium text-white dark:bg-white dark:text-slate-950"
          >
            Return home
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
