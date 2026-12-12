"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const subscribe = () => () => {};

export default function AdminLoginPage() {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const router = useRouter();
  const [visible, setVisible] = useState(false);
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
        email: email.trim(),
        password,
        redirect: false,
      });

      if (!result || result.error) {
        setError(
          "Unable to sign in. Check your username or email and password.",
        );
        setLoading(false);
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Sign-in is unavailable. Please try again later.");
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

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-9">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-secondary">
            <Lock className="h-3.5 w-3.5" />
            Discover Quezon CMS
          </div>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-primary">
            Editorial sign-in
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Use your administrator or editor account.
          </p>

          <form
            method="post"
            onSubmit={handleSubmit}
            className="mt-6 space-y-4"
          >
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground"
              >
                Username or email
              </label>
              <Input
                id="login-email"
                type="text"
                autoCapitalize="none"
                spellCheck={false}
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin, editor, or you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground"
              >
                Password
              </label>
              <div className="relative">
                <Input
                  id="login-password"
                  className="pr-12"
                  type={visible ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-0 top-0 cursor-pointer p-2.5 text-muted-foreground"
                  aria-label={visible ? "Hide password" : "Show password"}
                  onClick={() => setVisible(!visible)}
                >
                  {visible ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-md border border-error-border bg-error-surface p-3 text-xs text-error"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={!ready || loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
            <noscript>Enable JavaScript to sign in.</noscript>
          </form>
        </div>
      </div>
    </div>
  );
}
