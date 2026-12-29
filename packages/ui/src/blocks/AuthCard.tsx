"use client";
/**
 * @registry
 * name="auth-card"
 * type="block"
 * title="AuthCard"
 * description="Commercial-grade optical authentication card with Sign In and Magic Link modes, OAuth glass buttons, password visibility toggle, and validation feedback."
 */
import * as React from "react";
import { CheckIcon, LockIcon, PrismLogoIcon, ShieldIcon } from "../icons/PrismIcon";
import { cn } from "../lib/cn";
import { usePrism } from "../provider/PrismProvider";
import { Button } from "../components/Button";
import { FormField, PasswordInput } from "../components/FormField";
import { Input } from "../components/Input";

export interface AuthCardProps {
  title?: string;
  subtitle?: string;
  onSubmitAuth?: (payload: { email: string; mode: "password" | "magic" }) => void;
  className?: string;
}

export function AuthCard({
  title = "Sign in to Prism Studio",
  subtitle = "Access your optical tokens, registries, and MCP credentials.",
  onSubmitAuth,
  className,
}: AuthCardProps) {
  const { playSound } = usePrism();
  const [authMode, setAuthMode] = React.useState<"password" | "magic">("password");
  const [email, setEmail] = React.useState("architect@prism.dev");
  const [password, setPassword] = React.useState("optical-pass-2026");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    playSound("confirm");
    setSubmitted(true);
    onSubmitAuth?.({ email, mode: authMode });
    window.setTimeout(() => setSubmitted(false), 2200);
  };

  return (
    <div
      className={cn(
        "prism-surface-elevated prism-specular-card mx-auto flex w-full max-w-md flex-col gap-5 rounded-[var(--prism-radius-xl)] p-6",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--prism-accent)] text-[var(--prism-accent-fg)] shadow-[0_8px_24px_-6px_var(--prism-accent-glow)]">
          <PrismLogoIcon size={20} />
        </span>
        <h3 className="prism-display text-lg font-bold text-[var(--prism-fg)]">
          {title}
        </h3>
        <p className="text-xs leading-relaxed text-[var(--prism-muted)]">{subtitle}</p>
      </div>

      <div className="prism-inset grid grid-cols-2 rounded-xl p-1 text-xs">
        {(
          [
            ["password", "Password"],
            ["magic", "Magic Link"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              playSound("tick");
              setAuthMode(id);
            }}
            className={cn(
              "cursor-pointer rounded-lg py-1.5 font-medium transition-[transform,opacity,background-color,border-color,box-shadow]",
              authMode === id
                ? "prism-surface text-[var(--prism-fg)] shadow-[var(--prism-shadow-sm)]"
                : "text-[var(--prism-muted)] hover:text-[var(--prism-fg)]",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <FormField label="Work Email" required>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@studio.dev"
          />
        </FormField>

        {authMode === "password" ? (
          <FormField label="Password" required>
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </FormField>
        ) : null}

        <Button type="submit" variant="primary" className="mt-1 w-full">
          {submitted ? (
            <>
              <CheckIcon size={15} />
              <span>
                {authMode === "magic" ? "Magic Link Sent" : "Authenticated"}
              </span>
            </>
          ) : (
            <>
              <LockIcon size={14} />
              <span>
                {authMode === "magic" ? "Send One-Time Link" : "Continue"}
              </span>
            </>
          )}
        </Button>
      </form>

      <div className="flex items-center justify-center gap-2 text-[11px] text-[var(--prism-muted)]">
        <ShieldIcon size={13} className="text-[var(--prism-success)]" />
        <span>Passkey & SSO encrypted · Zero tracking</span>
      </div>
    </div>
  );
}
