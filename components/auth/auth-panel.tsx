"use client";

import { LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";

import { useAuth } from "@/components/providers/auth-provider";
import { GlassCard } from "@/components/ui/glass-card";

export function AuthPanel() {
  const { configured, signInWithEmail, signInWithGoogle, signUpWithEmail } = useAuth();
  const [mode, setMode] = useState<"sign-in" | "create-account">("sign-in");
  const [email, setEmail] = useState("athlete@muscularityfitness.com");
  const [password, setPassword] = useState("Muscularity123!");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      if (mode === "sign-in") {
        await signInWithEmail(email, password);
        setMessage("Signed in successfully.");
      } else {
        await signUpWithEmail(email, password);
        setMessage("Account created successfully.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <GlassCard className="grid gap-8 p-6 md:grid-cols-[1.05fr,0.95fr] md:p-8">
      <div className="space-y-5">
        <span className="glass-chip inline-flex rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em] text-foreground/72">
          Authentication
        </span>
        <div className="space-y-3">
          <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Welcome to the private training club.
          </h1>
          <p className="max-w-xl text-sm leading-7 text-foreground/68 md:text-base">
            Email auth and Google sign-in are wired through Firebase. Add your keys in
            <code className="mx-1 rounded bg-black/10 px-2 py-1 text-xs">.env.example</code>
            to activate live auth instantly.
          </p>
        </div>
        <div className="grid gap-4 rounded-[24px] border border-white/10 p-4 text-sm text-foreground/68">
          <p>
            <strong className="text-foreground">Auth status:</strong>{" "}
            {configured ? "Firebase configured" : "Firebase keys missing"}
          </p>
          <p>
            <strong className="text-foreground">Google login:</strong> available through popup flow
            once Firebase is connected.
          </p>
          <p>
            <strong className="text-foreground">Security:</strong> credentials never touch the
            client code beyond Firebase SDK submission.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-[28px] border border-white/10 p-4 md:p-5">
        <div className="flex gap-2 rounded-full border border-white/10 p-1">
          {[
            { label: "Sign in", value: "sign-in" },
            { label: "Create account", value: "create-account" },
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setMode(item.value as "sign-in" | "create-account")}
              className={`flex-1 rounded-full px-4 py-3 text-sm ${
                mode === item.value
                  ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                  : "text-foreground/68"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <label className="grid gap-2 text-sm text-foreground/68">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 outline-none"
            required
          />
        </label>
        <label className="grid gap-2 text-sm text-foreground/68">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 outline-none"
            required
            minLength={8}
          />
        </label>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-4 text-sm font-medium text-white transition hover:opacity-92 dark:bg-white dark:text-slate-950"
        >
          {submitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
          {mode === "sign-in" ? "Access account" : "Create account"}
        </button>

        <button
          type="button"
          onClick={() => void signInWithGoogle().catch((error: Error) => setMessage(error.message))}
          className="w-full rounded-full border border-white/12 px-5 py-4 text-sm font-medium text-foreground transition hover:bg-white/5"
        >
          Continue with Google
        </button>

        {message ? <p className="text-sm text-cyan-300">{message}</p> : null}
      </form>
    </GlassCard>
  );
}
