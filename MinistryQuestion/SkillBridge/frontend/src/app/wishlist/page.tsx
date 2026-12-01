"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import AuthGate from "@/components/AuthGate";
import { useAuth } from "@/lib/AuthContext";
import { COURSES_CATALOG } from "@/lib/intelligenceData";
import { Star, BookOpen } from "lucide-react";

function WishlistContent() {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!user) return;
    try {
      const raw = localStorage.getItem(`skillbridge_wishlist_${user.email}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setWishlist(new Set(parsed));
      }
    } catch { /* ignore */ }
  }, [user]);

  const toggleWishlist = (code: string) => {
    const next = new Set(wishlist);
    if (next.has(code)) next.delete(code);
    else next.add(code);
    setWishlist(next);
    if (user) localStorage.setItem(`skillbridge_wishlist_${user.email}`, JSON.stringify(Array.from(next)));
  };

  const courses = COURSES_CATALOG.filter((c) => {
    if (filter === "saved") return wishlist.has(c.code);
    if (filter === "high") return c.alignmentScore >= 80;
    return true;
  });

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-ink">My Wishlist</h1>
        <p className="text-sm text-ink-muted">Courses you&apos;re interested in — {wishlist.size} saved</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {[
          { id: "all", label: "All Courses" },
          { id: "saved", label: `Saved (${wishlist.size})` },
          { id: "high", label: "High Alignment" },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
              filter === f.id
                ? "bg-brand-500 text-brand-50 border-brand-500"
                : "text-ink-muted hover:text-ink border-line hover:bg-raised"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Course List */}
      <div className="space-y-2">
        {courses.map((c) => {
          const saved = wishlist.has(c.code);
          const score = c.alignmentScore;
          return (
            <div key={c.code} className="glass-card p-4 flex items-center gap-4">
              <button
                type="button"
                onClick={() => toggleWishlist(c.code)}
                aria-label={saved ? `Remove ${c.name} from wishlist` : `Save ${c.name} to wishlist`}
                aria-pressed={saved}
                className={`w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0 transition-colors ${
                  saved
                    ? "bg-info-tint border-info text-info"
                    : "bg-canvas border-line text-ink-faint hover:text-ink"
                }`}
              >
                <Star className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-bold text-ink truncate">{c.name}</h3>
                  <span className="text-[10px] font-mono text-ink-faint">{c.code}</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-ink-faint mt-0.5 flex-wrap">
                  <span>{c.provider}</span>
                  <span>·</span>
                  <span>{c.duration}</span>
                  <span>·</span>
                  <span>{c.annualIntake} intake</span>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="text-right">
                  <span className={`text-lg font-black font-mono ${score >= 80 ? "text-positive" : score >= 60 ? "text-warning" : "text-critical"}`}>
                    {score}
                  </span>
                  <p className="text-[9px] text-ink-faint uppercase">Alignment</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  c.recommendedAction === "MODERNIZE" ? "badge-update"
                    : c.recommendedAction === "KEEP" ? "badge-aligned"
                    : "badge-oversupplied"
                }`}>{c.recommendedAction}</span>
              </div>
            </div>
          );
        })}
        {courses.length === 0 && (
          <div className="glass-card text-center py-12 space-y-2">
            <BookOpen className="w-8 h-8 mx-auto text-ink-faint" />
            <p className="text-sm text-ink-muted">
              {filter === "saved" ? "No courses saved yet. Star courses to add them here." : "No courses match this filter."}
            </p>
            {filter === "saved" && (
              <Link href="/courses" className="text-xs font-semibold text-info hover:underline inline-block">
                Browse all courses
              </Link>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default function WishlistPage() {
  return (
    <AuthGate>
      <WishlistContent />
    </AuthGate>
  );
}
