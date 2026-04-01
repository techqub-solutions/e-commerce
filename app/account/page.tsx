import type { Metadata } from "next";

import { AccountDashboard } from "@/components/account/account-dashboard";

export const metadata: Metadata = {
  title: "Account",
  description: "Manage your orders, profile, and wishlist inside the Muscularity Fitness member dashboard.",
};

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <AccountDashboard />
    </div>
  );
}
