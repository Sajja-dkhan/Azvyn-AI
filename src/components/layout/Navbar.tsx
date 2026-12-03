"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Layers,
  Menu,
  MessageSquareCode,
  PhoneCall,
  TrendingUp,
  Workflow,
  X,
} from "lucide-react";
import { AzvynLogo } from "@/components/layout/AzvynLogo";
import { Button } from "@/components/ui/button";
import { navResources, navServices, type NavServiceItem } from "@/data/navigation";
import { getWhatsAppUrl } from "@/lib/env";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const serviceIcons: Record<NavServiceItem["iconName"], React.ElementType> = {
  PhoneCall,
  MessageSquareCode,
  Layers,
  Workflow,
  TrendingUp,
};

const serviceGroups: NavServiceItem["group"][] = [
  "AI Agents & Voice",
  "CRM & Automation",
  "Integrations",
];

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [activeMenu, setActiveMenu] = React.useState<{
    type: "services" | "resources" | "mobile";
    path: string;
  } | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = React.useState(true);
  const lastScrollY = React.useRef(0);
  const navRef = React.useRef<HTMLElement>(null);

  const servicesOpen =
    activeMenu?.type === "services" && activeMenu.path === pathname;
  const resourcesOpen =
    activeMenu?.type === "resources" && activeMenu.path === pathname;
  const mobileOpen =
    activeMenu?.type === "mobile" && activeMenu.path === pathname;

  const setServicesOpen = React.useCallback(
    (open: boolean | ((prev: boolean) => boolean)) => {
      setActiveMenu((prev) => {
        const current = prev?.type === "services" && prev.path === pathname;
        const next = typeof open === "function" ? open(current) : open;
        return next ? { type: "services", path: pathname } : null;
      });
    },
    [pathname]
  );

  const setResourcesOpen = React.useCallback(
    (open: boolean | ((prev: boolean) => boolean)) => {
      setActiveMenu((prev) => {
        const current = prev?.type === "resources" && prev.path === pathname;
        const next = typeof open === "function" ? open(current) : open;
        return next ? { type: "resources", path: pathname } : null;
      });
    },
    [pathname]
  );

  const setMobileOpen = React.useCallback(
    (open: boolean | ((prev: boolean) => boolean)) => {
      setActiveMenu((prev) => {
        const current = prev?.type === "mobile" && prev.path === pathname;
        const next = typeof open === "function" ? open(current) : open;
        return next ? { type: "mobile", path: pathname } : null;
      });
    },
    [pathname]
  );

  React.useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);
      if (!mobileOpen && !servicesOpen && !resourcesOpen) {
        if (currentY > 120 && currentY > lastScrollY.current + 6) {
          setHidden(true);
        } else if (currentY < lastScrollY.current - 6 || currentY <= 48) {
          setHidden(false);
        }
      }
      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen, servicesOpen, resourcesOpen]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu((prev) => (prev?.type === "mobile" ? prev : null));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      ref={navRef}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-brand-navy/90 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.22)]"
          : "border-b border-transparent bg-transparent",
        hidden && !prefersReduced ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[82px] lg:px-8"
      >
        <AzvynLogo compactOnMobile />

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {/* Services Mega-Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-mega-menu"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer",
                pathname.startsWith("/services") || servicesOpen
                  ? "text-text-primary"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              Services
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  servicesOpen && "rotate-180 text-brand-orange"
                )}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  id="services-mega-menu"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute left-1/2 top-full w-[680px] -translate-x-1/4 pt-3"
                >
                  <div className="rounded-2xl border border-border bg-bg-surface/95 p-5 shadow-card backdrop-blur-xl">
                    <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                        Outcome-Led Automation Systems
                      </span>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-orange-light hover:text-brand-orange"
                      >
                        View all services <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {serviceGroups.map((group) => (
                        <div key={group} className="space-y-2">
                          <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                            {group}
                          </p>
                          {navServices
                            .filter((item) => item.group === group)
                            .map((item) => {
                              const Icon = serviceIcons[item.iconName];
                              return (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-brand-orange/35 hover:bg-bg-elevated/80"
                                >
                                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-deep/70 text-brand-orange transition-colors group-hover:border-brand-orange/40">
                                    <Icon className="h-4 w-4" />
                                  </span>
                                  <div>
                                    <p className="text-sm font-semibold text-text-primary group-hover:text-orange-light">
                                      {item.title}
                                    </p>
                                    <p className="mt-0.5 text-xs leading-snug text-text-muted">
                                      {item.description}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                        </div>
                      ))}
                      <div className="flex flex-col justify-between rounded-xl border border-border bg-bg-deep/70 p-4">
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-light">
                            <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
                            Not sure where to start?
                          </span>
                          <p className="mt-1.5 font-heading text-sm font-bold text-text-primary">
                            Free 30-Minute Automation Audit
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-text-muted">
                            Leave with a prioritized roadmap of your highest-ROI workflows.
                          </p>
                        </div>
                        <Link
                          href="/free-automation-audit"
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange hover:text-orange-light"
                        >
                          Request your free audit <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/#industries"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            Industries
          </Link>
          <Link
            href="/work"
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              pathname.startsWith("/work")
                ? "text-text-primary"
                : "text-text-secondary hover:text-text-primary"
            )}
          >
            Work
          </Link>
          <Link
            href="/how-it-works"
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              pathname === "/how-it-works"
                ? "text-text-primary"
                : "text-text-secondary hover:text-text-primary"
            )}
          >
            How It Works
          </Link>
          <Link
            href="/about"
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              pathname === "/about"
                ? "text-text-primary"
                : "text-text-secondary hover:text-text-primary"
            )}
          >
            About
          </Link>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={resourcesOpen}
              aria-controls="resources-menu"
              onClick={() => setResourcesOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary cursor-pointer"
            >
              Resources
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  resourcesOpen && "rotate-180 text-brand-orange"
                )}
              />
            </button>
            <AnimatePresence>
              {resourcesOpen && (
                <motion.div
                  id="resources-menu"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute right-0 top-full w-72 pt-3"
                >
                  <div className="space-y-1 rounded-2xl border border-border bg-bg-surface/95 p-2 shadow-card backdrop-blur-xl">
                    {navResources.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-xl p-3 transition-colors hover:bg-bg-elevated"
                      >
                        <p className="text-sm font-semibold text-text-primary">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-text-muted">
                          {item.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="px-2 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            Contact
          </Link>
          <Button asChild size="md" className="group">
            <Link href="/free-automation-audit">
              Book a Free Audit
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/free-automation-audit">Free Audit</Link>
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg-surface/80 text-text-primary transition-colors hover:border-brand-orange/50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 top-[76px] bottom-0 z-40 overflow-y-auto border-t border-border bg-bg-deep/98 px-5 py-6 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-lg flex-col gap-5">
              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between py-2 font-heading text-lg font-bold text-text-primary cursor-pointer"
                >
                  Services
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 text-text-muted transition-transform",
                      mobileServicesOpen && "rotate-180 text-brand-orange"
                    )}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="mt-2 space-y-2 border-l border-border pl-4">
                    <Link
                      href="/services"
                      className="block py-1.5 text-sm font-semibold text-orange-light"
                    >
                      All Services Overview →
                    </Link>
                    {navServices.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="block rounded-lg py-1.5 text-sm font-medium text-text-secondary hover:text-text-primary"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-3 border-t border-border pt-4">
                <Link
                  href="/#industries"
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 font-heading text-lg font-bold text-text-primary"
                >
                  Industries
                </Link>
                <Link
                  href="/work"
                  className="py-1.5 font-heading text-lg font-bold text-text-primary"
                >
                  Work & Demos
                </Link>
                <Link
                  href="/how-it-works"
                  className="py-1.5 font-heading text-lg font-bold text-text-primary"
                >
                  How It Works
                </Link>
                <Link
                  href="/about"
                  className="py-1.5 font-heading text-lg font-bold text-text-primary"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className="py-1.5 font-heading text-lg font-bold text-text-primary"
                >
                  Contact
                </Link>
              </div>

              <div className="mt-2 space-y-3 border-t border-border pt-5">
                <Button asChild size="lg" className="w-full">
                  <Link href="/free-automation-audit">
                    Book a Free Audit <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg" className="w-full">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("whatsapp_click", { location: "mobile_menu" })
                    }
                  >
                    Message us on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
