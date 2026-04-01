import type { Metadata } from "next";

import { AdminConsole } from "@/components/admin/admin-console";

export const metadata: Metadata = {
  title: "Admin",
  description: "Manage products, orders, and top-line analytics from the Muscularity Fitness admin console.",
};

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 md:px-6">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Admin panel</p>
        <h1 className="font-display text-5xl font-semibold tracking-tight md:text-6xl">Commerce control room</h1>
      </div>
      <AdminConsole />
    </div>
  );
}
