"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

export default function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await forgotPassword(email);
      if (result.success) {
        setSuccess(true);
      } else {
        setError(result.error || "Unable to send reset instructions. Verify your email and try again.");
      }
    } catch {
      setError("Unable to reach password recovery service. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink">Reset your password</h1>
          <p className="text-sm text-ink-muted mt-1">Enter your email and we&apos;ll send you a reset link</p>
        </div>

        {success ? (
          <div className="glass-card p-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-positive-tint border border-positive flex items-center justify-center text-positive">
              <Check className="w-7 h-7" />
            </div>
            <h2 className="text-lg font-bold text-ink">Check your email</h2>
            <p className="text-sm text-ink-muted">
              If an account exists for <span className="text-ink font-medium">{email}</span>, we&apos;ve sent password reset instructions.
            </p>
            <Link href="/login" className="btn-glow inline-flex text-sm py-2.5 px-6">
              Back to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="glass-card p-7 space-y-5">
            {error && (
              <div role="alert" className="bg-critical-tint border border-critical rounded-xl px-4 py-3 text-sm text-critical">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="forgot-email" className="block text-xs font-semibold text-ink-muted">
                Email address
              </label>
              <input
                id="forgot-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-line text-ink text-sm focus:outline-none focus:border-info transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-glow w-full justify-center text-sm py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        )}

        <p className="text-center text-sm text-ink-muted">
          Remember your password?{" "}
          <Link href="/login" className="text-info hover:underline font-semibold">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
