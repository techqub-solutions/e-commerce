"use client";

import { useState } from "react";

import { ProductCard } from "@/components/commerce/product-card";
import { useAuth } from "@/components/providers/auth-provider";
import { useWishlist } from "@/components/providers/wishlist-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { orders, products, profile } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const tabs = ["Overview", "Orders", "Profile", "Wishlist"] as const;

export function AccountDashboard() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Overview");
  const { user, signOutUser } = useAuth();
  const { items } = useWishlist();
  const wishlistProducts = products.filter((product) => items.includes(product.id));

  return (
    <div className="space-y-6">
      <GlassCard className="grid gap-6 p-6 md:grid-cols-[1.3fr,0.7fr]">
        <div className="space-y-4">
          <span className="glass-chip inline-flex rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em] text-foreground/72">
            Member dashboard
          </span>
          <div className="space-y-2">
            <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
              {user?.displayName ?? profile.name}
            </h1>
            <p className="text-sm leading-7 text-foreground/68 md:text-base">
              {user?.email ?? profile.email} • {profile.tier} • {profile.points} loyalty points
            </p>
          </div>
        </div>
        <div className="grid gap-3 md:content-start">
          <GlassCard className="p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Lifetime spend</p>
            <p className="mt-2 text-3xl font-semibold">{formatCurrency(570)}</p>
          </GlassCard>
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="rounded-full border border-white/10 px-5 py-4 text-sm text-foreground/70 transition hover:bg-white/5"
          >
            Sign out
          </button>
        </div>
      </GlassCard>

      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-5 py-3 text-sm ${
              activeTab === tab
                ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                : "border border-white/10 text-foreground/68 hover:bg-white/5"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" ? (
        <div className="grid gap-5 md:grid-cols-3">
          <GlassCard className="p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Orders placed</p>
            <p className="mt-3 text-4xl font-semibold">{orders.length}</p>
          </GlassCard>
          <GlassCard className="p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Wishlist saved</p>
            <p className="mt-3 text-4xl font-semibold">{items.length}</p>
          </GlassCard>
          <GlassCard className="p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Avg order value</p>
            <p className="mt-3 text-4xl font-semibold">{formatCurrency(190)}</p>
          </GlassCard>
        </div>
      ) : null}

      {activeTab === "Orders" ? (
        <div className="space-y-4">
          {orders.map((order) => (
            <GlassCard
              key={order.id}
              className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="font-display text-2xl font-semibold">{order.id}</p>
                <p className="text-sm text-foreground/62">
                  {order.items} items • Placed {order.placedAt}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-foreground/68">
                  {order.status}
                </span>
                <p className="text-xl font-semibold">{formatCurrency(order.total)}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      ) : null}

      {activeTab === "Profile" ? (
        <GlassCard className="grid gap-4 p-6 md:grid-cols-2">
          <label className="grid gap-2 text-sm text-foreground/68">
            Full name
            <input
              defaultValue={profile.name}
              className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 outline-none"
            />
          </label>
          <label className="grid gap-2 text-sm text-foreground/68">
            Email
            <input
              defaultValue={profile.email}
              className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 outline-none"
            />
          </label>
          <label className="grid gap-2 text-sm text-foreground/68">
            Member tier
            <input
              defaultValue={profile.tier}
              className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 outline-none"
            />
          </label>
          <label className="grid gap-2 text-sm text-foreground/68">
            Preferred theme
            <input
              defaultValue={profile.preferredMode}
              className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 outline-none"
            />
          </label>
        </GlassCard>
      ) : null}

      {activeTab === "Wishlist" ? (
        wishlistProducts.length ? (
          <div id="wishlist" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <GlassCard className="p-8 text-center text-sm text-foreground/62">
            Save products to your wishlist and they’ll show up here instantly.
          </GlassCard>
        )
      ) : null}
    </div>
  );
}
