import {
  ArrowRight,
  PlayCircle,
  Sparkles,
  ShieldCheck,
  TimerReset,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { GlassCard } from "@/components/ui/glass-card";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pt-8 md:px-6 md:pt-10">
      <div className="glass-panel noise-mask mx-auto max-w-7xl overflow-hidden rounded-[44px] p-3 md:p-4">
        <div className="relative min-h-[620px] overflow-hidden rounded-[36px]">
          <Image
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1800&q=80"
            alt="Muscularity Fitness premium campaign hero"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(5,8,14,0.9)_12%,rgba(5,8,14,0.56)_42%,rgba(5,8,14,0.14)_70%,rgba(5,8,14,0.78)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(125,211,252,0.26),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.18),transparent_26%)]" />

          <div className="relative flex min-h-[620px] flex-col justify-between p-6 text-white md:p-8 xl:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                <div className="glass-chip inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.32em] text-white/88">
                  <Sparkles className="h-3.5 w-3.5" />
                  Muscularity Signature Drop
                </div>
                <div className="glass-chip inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.32em] text-white/76">
                  <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse-glow" />
                  Spring / Summer 2026
                </div>
              </div>

              <div className="glass-chip hidden rounded-[26px] px-5 py-4 lg:block">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">Private preview</p>
                <p className="mt-2 font-display text-2xl font-semibold">01:48</p>
                <p className="mt-1 text-sm text-white/64">Campaign reel runtime</p>
              </div>
            </div>

            <div className="grid gap-8 xl:grid-cols-[1.08fr,0.92fr] xl:items-end">
              <div className="max-w-4xl space-y-5">
                <p className="text-xs uppercase tracking-[0.38em] text-white/50">
                  Muscularity Fitness / premium performancewear
                </p>
                <h1 className="font-display text-[3rem] font-semibold leading-[0.9] tracking-[-0.06em] md:text-[4.8rem] xl:text-[6rem]">
                  Refined strength,
                  <br />
                  <span className="text-white/82">premium presence.</span>
                </h1>
                <div className="grid gap-4 lg:grid-cols-[1.2fr,0.8fr]">
                  <p className="max-w-2xl text-base leading-8 text-white/72 md:text-lg">
                    Muscularity Fitness is framed like a luxury campaign, not a stock storefront:
                    quieter typography, cleaner glass layers, and a sharper first impression that
                    feels more expensive without feeling oversized.
                  </p>
                  <div className="glass-chip rounded-[28px] p-5">
                    <p className="text-[10px] uppercase tracking-[0.32em] text-white/55">Design note</p>
                    <p className="mt-3 font-display text-xl font-semibold">
                      Luxury studio energy with high-performance discipline.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-4 text-sm font-medium text-slate-950 shadow-[0_18px_40px_rgba(255,255,255,0.18)] ring-1 ring-white/70 transition hover:opacity-92"
                    style={{ color: "#020617", backgroundColor: "#ffffff" }}
                  >
                    <span style={{ color: "#020617" }}>Shop the drop</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/products?sort=latest"
                    className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/8 px-5 py-4 text-sm font-medium text-white transition hover:bg-white/12"
                  >
                    New arrivals
                  </Link>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-black/18 px-5 py-4 text-sm font-medium text-white/86 transition hover:bg-black/24"
                  >
                    <PlayCircle className="h-4 w-4" />
                    Watch campaign
                  </button>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-1">
                <GlassCard className="border-white/12 bg-white/10 p-4 text-white shadow-black/20">
                  <ShieldCheck className="h-4 w-4 text-cyan-200" />
                  <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-white/45">Service</p>
                  <p className="mt-1 font-display text-lg font-semibold">24h dispatch</p>
                  <p className="mt-1 text-sm text-white/62">Concierge delivery and easy exchange.</p>
                </GlassCard>
                <GlassCard className="border-white/12 bg-white/10 p-4 text-white shadow-black/20">
                  <TimerReset className="h-4 w-4 text-cyan-200" />
                  <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-white/45">Experience</p>
                  <p className="mt-1 font-display text-lg font-semibold">Fast by design</p>
                  <p className="mt-1 text-sm text-white/62">Polished motion, lightweight feel.</p>
                </GlassCard>
                <GlassCard className="border-white/12 bg-white/10 p-4 text-white shadow-black/20">
                  <Zap className="h-4 w-4 text-cyan-200" />
                  <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-white/45">Curation</p>
                  <p className="mt-1 font-display text-lg font-semibold">Intent-led picks</p>
                  <p className="mt-1 text-sm text-white/62">Smart recommendations built in.</p>
                </GlassCard>
              </div>
            </div>

            <div className="grid gap-3 pt-5 md:grid-cols-[1.15fr,0.75fr,0.75fr] xl:max-w-[66%]">
              <div className="glass-chip rounded-[28px] p-4">
                <p className="text-[10px] uppercase tracking-[0.32em] text-white/48">Brand outlook</p>
                <p className="mt-2 text-sm leading-6 text-white/66">
                  Cleaner composition, richer contrast, quieter motion.
                </p>
              </div>
              <div className="glass-chip rounded-[28px] p-4">
                <p className="text-[10px] uppercase tracking-[0.32em] text-white/48">Delivery</p>
                <p className="mt-2 font-display text-3xl font-semibold">24h</p>
                <p className="mt-0.5 text-sm text-white/66">Priority dispatch</p>
              </div>
              <div className="glass-chip rounded-[28px] p-4">
                <p className="text-[10px] uppercase tracking-[0.32em] text-white/48">Community</p>
                <p className="mt-2 font-display text-3xl font-semibold">42k</p>
                <p className="mt-0.5 text-sm text-white/66">Athletes engaged</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
