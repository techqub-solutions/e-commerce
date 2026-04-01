export function NewsletterBanner() {
  return (
    <section className="px-4 md:px-0">
      <div className="glass-panel mx-auto max-w-5xl rounded-[36px] px-6 py-10 text-center md:px-10">
        <span className="glass-chip inline-flex rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em] text-foreground/72">
          Newsletter
        </span>
        <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight md:text-5xl">
          Join the early-access performance list.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-foreground/68 md:text-base">
          Launch alerts, limited color drops, and premium training edits delivered with the same
          calm, high-signal tone as the brand.
        </p>
        <form className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 md:flex-row">
          <input
            type="email"
            placeholder="Email address"
            className="min-w-0 flex-1 rounded-full border border-white/10 bg-transparent px-5 py-4 outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-slate-950 px-6 py-4 text-sm font-medium text-white transition hover:opacity-92 dark:bg-white dark:text-slate-950"
          >
            Join the list
          </button>
        </form>
      </div>
    </section>
  );
}
