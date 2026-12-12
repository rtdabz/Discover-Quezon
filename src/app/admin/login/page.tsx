"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { AlertCircle, ArrowLeft, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (!result || result.error) {
        setError(
          "Invalid credentials or database not connected. Verify MySQL is running, seeded, and AUTH_SECRET is set."
        );
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Authentication request failed. Check server configuration.");
      setLoading(false);
    }
  }

  return (
    <div className="module-motion flex min-h-screen flex-col items-center justify-center bg-surface-subtle px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-secondary"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Discover Quezon
        </Link>

        <div className="rounded-md border border-border bg-surface p-8 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-secondary">
            <Lock className="h-3.5 w-3.5" />
            Protected CMS Portal
          </div>
          <h1 className="mt-2 font-editorial text-2xl font-semibold text-primary">
            Sign in to Discover Quezon CMS
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Administrator and Editor access requires a verified database account.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground"
              >
                Email
              </label>
              <Input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="editor@discoverquezon.local"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground"
              >
                Password
              </label>
              <Input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
              />
            </div>

            {error && (
              <div role="alert" className="flex items-start gap-2 rounded-md border border-error-border bg-error-surface p-3 text-xs text-error">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            Authentication uses Auth.js backed by MySQL + Prisma. Configure{" "}
            <code className="rounded bg-surface-subtle px-1 py-0.5 text-foreground">
              DATABASE_URL
            </code>{" "}
            and{" "}
            <code className="rounded bg-surface-subtle px-1 py-0.5 text-foreground">
              AUTH_SECRET
            </code>{" "}
            and run{" "}
            <code className="rounded bg-surface-subtle px-1 py-0.5 text-foreground">
              npx prisma db seed
            </code>
            .
          </div>
        </div>
      </div>
    </div>
  );
}
