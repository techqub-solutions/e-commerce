import type { Metadata } from "next";

import { AuthPanel } from "@/components/auth/auth-panel";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Access your Muscularity Fitness account with email authentication or Google login.",
};

export default function SignInPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <AuthPanel />
    </div>
  );
}
