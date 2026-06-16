"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X } from "lucide-react";
import { SERVICES, INDUSTRIES } from "@/lib/site-content";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Data — derive dropdown items from the content arrays
// ---------------------------------------------------------------------------
const SERVICE_LINKS = SERVICES.map((s) => ({
  label: s.title,
  href: `/services/${s.slug}`,
  tagline: s.tagline,
}));

const INDUSTRY_LINKS = INDUSTRIES.map((i) => ({
  label: i.title,
  href: `/industries/${i.slug}`,
  tagline: i.tagline,
}));

// ---------------------------------------------------------------------------
// Dropdown panel
// ---------------------------------------------------------------------------
interface DropdownPanelProps {
  items: { label: string; href: string; tagline: string }[];
  isOpen: boolean;
  onClose: () => void;
  indexPageHref: string;
  indexPageLabel: string;
}

function DropdownPanel({
  items,
  isOpen,
  onClose,
  indexPageHref,
  indexPageLabel,
}: DropdownPanelProps) {
  return (
    <div
      role="menu"
      aria-hidden={!isOpen}
      className={cn(
        "absolute left-1/2 top-full mt-2 w-[640px] -translate-x-1/2 rounded-xl border border-white/10 bg-black/95 shadow-2xl backdrop-blur-md",
        "transition-all duration-200 origin-top",
        isOpen
          ? "pointer-events-auto opacity-100 scale-100 translate-y-0"
          : "pointer-events-none opacity-0 scale-95 -translate-y-1"
      )}
    >
      <div className="grid grid-cols-2 gap-1 p-4">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            role="menuitem"
            onClick={onClose}
            className="group rounded-lg px-4 py-3 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <span className="block text-sm font-medium text-white group-hover:text-white">
              {item.label}
            </span>
            <span className="mt-0.5 block text-xs text-white/50 leading-relaxed line-clamp-1">
              {item.tagline}
            </span>
          </Link>
        ))}
      </div>
      <div className="border-t border-white/10 px-4 py-3">
        <Link
          href={indexPageHref}
          onClick={onClose}
          className="text-xs font-medium text-white/60 hover:text-white transition-colors"
        >
          View all {indexPageLabel} &rarr;
        </Link>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Props — controls whether the navbar starts transparent (over a dark hero)
// ---------------------------------------------------------------------------
export interface SiteNavbarProps {
  /** When true: starts transparent, gains bg on scroll. Use on the home page. */
  transparentUntilScrolled?: boolean;
  /** Extra class on the header element (e.g. to push hero content down) */
  className?: string;
}

// ---------------------------------------------------------------------------
// SiteNavbar
// ---------------------------------------------------------------------------
export function SiteNavbar({
  transparentUntilScrolled = false,
  className,
}: SiteNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);

  // Which desktop dropdown is open: null | "services" | "industries"
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Refs for close-on-outside-click and hover-intent timeout
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // Escape key closes everything
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const openDropdown = useCallback((name: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveDropdown(name);
  }, []);

  const scheduleClose = useCallback(() => {
    closeTimerRef.current = setTimeout(() => setActiveDropdown(null), 120);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  const closeDropdown = useCallback(() => setActiveDropdown(null), []);

  const isTransparent = transparentUntilScrolled && !scrolled;

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isTransparent
          ? "bg-transparent"
          : "bg-white/95 shadow-sm backdrop-blur-md border-b border-gray-100",
        className
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Wordmark */}
        <Link
          href="/"
          className={cn(
            "font-heading text-xl font-normal tracking-tight transition-colors",
            isTransparent ? "text-white" : "text-gray-900"
          )}
        >
          Northcrest Advisors
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {/* Services dropdown trigger */}
          <div
            className="relative"
            onMouseEnter={() => openDropdown("services")}
            onMouseLeave={scheduleClose}
          >
            <div className="inline-flex items-center">
              <Link
                href="/services"
                className={cn(
                  "rounded-l-md px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                  isTransparent
                    ? "text-white/80 hover:text-white focus-visible:ring-white"
                    : "text-gray-600 hover:text-gray-900 focus-visible:ring-gray-900"
                )}
              >
                Services
              </Link>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={activeDropdown === "services"}
                aria-label="Toggle Services menu"
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "services" ? null : "services"
                  )
                }
                onFocus={() => openDropdown("services")}
                className={cn(
                  "rounded-r-md px-1 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                  isTransparent
                    ? "text-white/80 hover:text-white focus-visible:ring-white"
                    : "text-gray-600 hover:text-gray-900 focus-visible:ring-gray-900"
                )}
              >
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    activeDropdown === "services" ? "rotate-180" : ""
                  )}
                />
              </button>
            </div>

            <div
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
            >
              <DropdownPanel
                items={SERVICE_LINKS}
                isOpen={activeDropdown === "services"}
                onClose={closeDropdown}
                indexPageHref="/services"
                indexPageLabel="Services"
              />
            </div>
          </div>

          {/* Industries dropdown trigger */}
          <div
            className="relative"
            onMouseEnter={() => openDropdown("industries")}
            onMouseLeave={scheduleClose}
          >
            <div className="inline-flex items-center">
              <Link
                href="/industries"
                className={cn(
                  "rounded-l-md px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                  isTransparent
                    ? "text-white/80 hover:text-white focus-visible:ring-white"
                    : "text-gray-600 hover:text-gray-900 focus-visible:ring-gray-900"
                )}
              >
                Industries
              </Link>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={activeDropdown === "industries"}
                aria-label="Toggle Industries menu"
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "industries" ? null : "industries"
                  )
                }
                onFocus={() => openDropdown("industries")}
                className={cn(
                  "rounded-r-md px-1 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                  isTransparent
                    ? "text-white/80 hover:text-white focus-visible:ring-white"
                    : "text-gray-600 hover:text-gray-900 focus-visible:ring-gray-900"
                )}
              >
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    activeDropdown === "industries" ? "rotate-180" : ""
                  )}
                />
              </button>
            </div>

            <div
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
            >
              <DropdownPanel
                items={INDUSTRY_LINKS}
                isOpen={activeDropdown === "industries"}
                onClose={closeDropdown}
                indexPageHref="/industries"
                indexPageLabel="Industries"
              />
            </div>
          </div>

          {/* Simple links */}
          {[
            { label: "About", href: "/about" },
            { label: "Team", href: "/team" },
            { label: "Insights", href: "/insights" },
          ].map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className={cn(
                "rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                isTransparent
                  ? "text-white/80 hover:text-white focus-visible:ring-white"
                  : "text-gray-600 hover:text-gray-900 focus-visible:ring-gray-900"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="outline"
            size="sm"
            className={cn(
              isTransparent
                ? "border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                : "border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50"
            )}
            asChild
          >
            <Link href="/client-portal">Client Portal</Link>
          </Button>
          <Button
            size="sm"
            className={cn(
              isTransparent
                ? "bg-white text-black hover:bg-white/90"
                : "bg-gray-900 text-white hover:bg-gray-700"
            )}
            asChild
          >
            <Link href="/contact">Book a Consult</Link>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className={cn(
            "md:hidden transition-colors",
            isTransparent ? "text-white" : "text-gray-900"
          )}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className={cn(
            "border-t md:hidden",
            isTransparent
              ? "border-white/10 bg-black/95"
              : "border-gray-100 bg-white"
          )}
        >
          <nav className="flex flex-col px-6 py-4 gap-1" aria-label="Mobile navigation">
            {/* Services accordion */}
            <button
              type="button"
              className={cn(
                "flex w-full items-center justify-between rounded-md px-3 py-2 text-sm text-left transition-colors",
                isTransparent
                  ? "text-white/80 hover:text-white"
                  : "text-gray-700 hover:text-gray-900"
              )}
              onClick={() => setMobileServicesOpen((v) => !v)}
              aria-expanded={mobileServicesOpen}
            >
              Services
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  mobileServicesOpen ? "rotate-180" : ""
                )}
              />
            </button>
            {mobileServicesOpen && (
              <div className="ml-4 flex flex-col gap-1">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm transition-colors",
                      isTransparent
                        ? "text-white/70 hover:text-white"
                        : "text-gray-600 hover:text-gray-900"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/services"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-xs font-medium transition-colors",
                    isTransparent
                      ? "text-white/50 hover:text-white"
                      : "text-gray-500 hover:text-gray-900"
                  )}
                >
                  View all Services &rarr;
                </Link>
              </div>
            )}

            {/* Industries accordion */}
            <button
              type="button"
              className={cn(
                "flex w-full items-center justify-between rounded-md px-3 py-2 text-sm text-left transition-colors",
                isTransparent
                  ? "text-white/80 hover:text-white"
                  : "text-gray-700 hover:text-gray-900"
              )}
              onClick={() => setMobileIndustriesOpen((v) => !v)}
              aria-expanded={mobileIndustriesOpen}
            >
              Industries
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  mobileIndustriesOpen ? "rotate-180" : ""
                )}
              />
            </button>
            {mobileIndustriesOpen && (
              <div className="ml-4 flex flex-col gap-1">
                {INDUSTRY_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm transition-colors",
                      isTransparent
                        ? "text-white/70 hover:text-white"
                        : "text-gray-600 hover:text-gray-900"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/industries"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-xs font-medium transition-colors",
                    isTransparent
                      ? "text-white/50 hover:text-white"
                      : "text-gray-500 hover:text-gray-900"
                  )}
                >
                  View all Industries &rarr;
                </Link>
              </div>
            )}

            {/* Flat links */}
            {[
              { label: "About", href: "/about" },
              { label: "Team", href: "/team" },
              { label: "Insights", href: "/insights" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2 text-sm transition-colors",
                  isTransparent
                    ? "text-white/80 hover:text-white"
                    : "text-gray-700 hover:text-gray-900"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="px-6 pb-6 flex flex-col gap-3">
            <Button
              variant="outline"
              className={cn(
                "w-full",
                isTransparent
                  ? "border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              )}
              asChild
            >
              <Link href="/client-portal" onClick={() => setMobileOpen(false)}>
                Client Portal
              </Link>
            </Button>
            <Button
              className={cn(
                "w-full",
                isTransparent
                  ? "bg-white text-black hover:bg-white/90"
                  : "bg-gray-900 text-white hover:bg-gray-700"
              )}
              asChild
            >
              <Link href="/contact" onClick={() => setMobileOpen(false)}>
                Book a Consult
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
