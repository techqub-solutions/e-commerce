"use client";

import { BarChart3, Package, ReceiptText } from "lucide-react";
import { useState } from "react";

import { GlassCard } from "@/components/ui/glass-card";
import { orders, products as seedProducts } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const tabs = ["Products", "Orders", "Analytics"] as const;

export function AdminConsole() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Products");
  const [products, setProducts] = useState(seedProducts.slice(0, 6));
  const [draftName, setDraftName] = useState("");
  const [draftPrice, setDraftPrice] = useState("88");

  function addProduct() {
    if (!draftName.trim()) {
      return;
    }

    setProducts((currentProducts) => [
      {
        ...currentProducts[0],
        id: `${Date.now()}`,
        slug: draftName.toLowerCase().replaceAll(" ", "-"),
        name: draftName,
        price: Number(draftPrice),
      },
      ...currentProducts,
    ]);
    setDraftName("");
    setDraftPrice("88");
  }

  function deleteProduct(id: string) {
    setProducts((currentProducts) => currentProducts.filter((product) => product.id !== id));
  }

  return (
    <div className="space-y-6">
      <GlassCard className="grid gap-5 p-6 md:grid-cols-3">
        <div className="rounded-[24px] border border-white/10 p-4">
          <div className="inline-flex rounded-full border border-white/10 p-3">
            <Package className="h-5 w-5" />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-foreground/45">Inventory value</p>
          <p className="mt-2 text-3xl font-semibold">{formatCurrency(12480)}</p>
        </div>
        <div className="rounded-[24px] border border-white/10 p-4">
          <div className="inline-flex rounded-full border border-white/10 p-3">
            <ReceiptText className="h-5 w-5" />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-foreground/45">Orders today</p>
          <p className="mt-2 text-3xl font-semibold">34</p>
        </div>
        <div className="rounded-[24px] border border-white/10 p-4">
          <div className="inline-flex rounded-full border border-white/10 p-3">
            <BarChart3 className="h-5 w-5" />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-foreground/45">Conversion lift</p>
          <p className="mt-2 text-3xl font-semibold">+18.4%</p>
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

      {activeTab === "Products" ? (
        <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <GlassCard className="space-y-4 p-5">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Inventory</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">Manage products</h2>
            </div>
            <div className="space-y-3">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="grid gap-3 rounded-[22px] border border-white/10 p-4 md:grid-cols-[1fr,auto,auto]"
                >
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-foreground/62">
                      {product.collection} • {product.category}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-foreground/72">{formatCurrency(product.price)}</p>
                  <button
                    type="button"
                    onClick={() => deleteProduct(product.id)}
                    className="text-sm text-rose-300"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="space-y-4 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Add product</p>
            <label className="grid gap-2 text-sm text-foreground/68">
              Product name
              <input
                value={draftName}
                onChange={(event) => setDraftName(event.target.value)}
                className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 outline-none"
              />
            </label>
            <label className="grid gap-2 text-sm text-foreground/68">
              Price
              <input
                value={draftPrice}
                onChange={(event) => setDraftPrice(event.target.value)}
                className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 outline-none"
              />
            </label>
            <button
              type="button"
              onClick={addProduct}
              className="rounded-full bg-slate-950 px-5 py-4 text-sm font-medium text-white dark:bg-white dark:text-slate-950"
            >
              Save product
            </button>
          </GlassCard>
        </div>
      ) : null}

      {activeTab === "Orders" ? (
        <GlassCard className="space-y-4 p-5">
          {orders.map((order) => (
            <div
              key={order.id}
              className="grid gap-3 rounded-[22px] border border-white/10 p-4 md:grid-cols-[1fr,auto,auto]"
            >
              <div>
                <p className="font-medium">{order.id}</p>
                <p className="text-sm text-foreground/62">
                  {order.items} items • {order.placedAt}
                </p>
              </div>
              <select
                defaultValue={order.status}
                className="rounded-full border border-white/10 bg-transparent px-4 py-2 text-sm outline-none"
              >
                <option>Processing</option>
                <option>Packed</option>
                <option>Delivered</option>
              </select>
              <p className="text-sm font-medium">{formatCurrency(order.total)}</p>
            </div>
          ))}
        </GlassCard>
      ) : null}

      {activeTab === "Analytics" ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <GlassCard className="space-y-4 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Channel mix</p>
            {[
              { label: "Organic", value: 58 },
              { label: "Influencer", value: 26 },
              { label: "Paid social", value: 16 },
            ].map((channel) => (
              <div key={channel.label} className="space-y-2">
                <div className="flex items-center justify-between text-sm text-foreground/72">
                  <span>{channel.label}</span>
                  <span>{channel.value}%</span>
                </div>
                <div className="h-3 rounded-full bg-white/6">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-cyan-300 via-white/70 to-fuchsia-300"
                    style={{ width: `${channel.value}%` }}
                  />
                </div>
              </div>
            ))}
          </GlassCard>
          <GlassCard className="space-y-4 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Top metrics</p>
            <div className="grid gap-3 md:grid-cols-2">
              {[
                { label: "Repeat customers", value: "42%" },
                { label: "Avg session", value: "6m 12s" },
                { label: "Return rate", value: "2.3%" },
                { label: "AOV", value: "$190" },
              ].map((metric) => (
                <div key={metric.label} className="rounded-[22px] border border-white/10 p-4">
                  <p className="text-sm text-foreground/60">{metric.label}</p>
                  <p className="mt-2 text-3xl font-semibold">{metric.value}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      ) : null}
    </div>
  );
}
