"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SihDemoModal from "@/components/SihDemoModal";
import { BrandMark, Button } from "@/components/ui";
import { useAuth } from "@/lib/AuthContext";
import { useTheme } from "@/lib/ThemeContext";
import { Rocket, Sun, Moon, ChevronDown, Menu, X as CloseIcon } from "lucide-react";

const NAV_ITEMS = [
  { name: "Overview", href: "/" },
  { name: "My Dashboard", href: "/my-dashboard" },
  { name: "My Readiness", href: "/career-readiness" },
  { name: "Wishlist", href: "/wishlist" },
  { name: "Courses", href: "/courses" },
];

const EXPLORE_ITEMS = [
  { name: "Skill Matrix", href: "/skill-matrix" },
  { name: "Pathways", href: "/career-pathways" },
  { name: "Employers", href: "/employers" },
];

const ADMIN_NAV_ITEMS = [
  { name: "Cockpit", href: "/dashboard" },
  { name: "Policy", href: "/policy-decisions" },
  { name: "Simulator", href: "/skill-gaps" },
  { name: "Districts", href: "/district-plans" },
  { name: "AI Advisor", href: "/curriculum-advisor" },
];

function AdminDropdown({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const active = ADMIN_NAV_ITEMS.some((i) => i.href === pathname);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 ${
          active
            ? "bg-raised text-ink border border-line"
            : "text-ink-muted hover:text-ink hover:bg-raised/60"
        }`}
      >
        Government
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full mt-1 w-44 py-1.5 rounded-xl bg-raised border border-line shadow-xl z-50">
          {ADMIN_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className={`block px-3 py-2 text-xs font-semibold transition-colors ${
                pathname === item.href
                  ? "text-info bg-info-tint"
                  : "text-ink-muted hover:text-ink hover:bg-canvas"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[var(--navbar)] backdrop-blur-md border-b border-line">
        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <BrandMark href="/" />

            {/* Desktop Nav Links */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-raised text-ink border border-line"
                        : "text-ink-muted hover:text-ink hover:bg-raised/60"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <span className="w-px h-4 bg-line mx-1" aria-hidden="true" />
              <AdminDropdown pathname={pathname} />
            </nav>

            {/* Right Action Buttons */}
            <div className="hidden sm:flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle light or dark theme"
                className="p-2 rounded-xl bg-transparent border border-line text-ink-muted hover:text-ink hover:bg-raised transition-colors"
                title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <Button
                variant="default"
                size="sm"
                onClick={() => setIsDemoModalOpen(true)}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Rocket className="w-3.5 h-3.5 text-info" /> Demo
                </span>
              </Button>

              {user ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-raised border border-line">
                    <div className="w-6 h-6 rounded-full bg-brand-500 border border-line flex items-center justify-center text-[10px] font-bold text-brand-50">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xs font-medium text-ink max-w-[100px] truncate">{user.name}</span>
                  </div>
                  <button
                    type="button"
                    onClick={logout}
                    className="text-xs text-critical hover:opacity-80 transition-opacity px-2 py-1.5"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Button variant="primary" size="sm" href="/login">
                  <span>Sign In</span>
                </Button>
              )}
            </div>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-raised transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-line bg-canvas px-4 pt-2 pb-6">
            <div className="space-y-3 pb-4 mb-2 border-b border-line">
              {[
                { label: "Main", items: NAV_ITEMS },
                { label: "Explore", items: EXPLORE_ITEMS },
                { label: "Government", items: ADMIN_NAV_ITEMS },
              ].map((group) => (
                <div key={group.label}>
                  <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-ink-faint px-1 mb-1">
                    {group.label}
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center min-h-[44px] px-3 py-2 rounded-md text-xs font-medium ${
                          pathname === item.href
                            ? "bg-raised text-ink border border-line"
                            : "text-ink-muted hover:bg-raised/60"
                        }`}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <Button
                variant="primary"
                size="sm"
                className="w-full min-h-[44px]"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsDemoModalOpen(true);
                }}
              >
                <Rocket className="w-3.5 h-3.5" /> Launch Demo Mode
              </Button>

              <Button
                variant="default"
                size="sm"
                className="w-full min-h-[44px]"
                onClick={toggleTheme}
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="w-3.5 h-3.5" /> Switch to Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" /> Switch to Dark Mode
                  </>
                )}
              </Button>

              {user ? (
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-raised border border-line min-h-[44px]">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-brand-500 border border-line flex items-center justify-center text-xs font-bold text-brand-50">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xs font-medium text-ink">{user.name}</span>
                  </div>
                  <button
                    onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                    className="text-xs text-critical hover:opacity-80"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Button
                  variant="default"
                  size="sm"
                  className="w-full min-h-[44px]"
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* SIH Demo Mode Modal */}
      <SihDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </>
  );
}