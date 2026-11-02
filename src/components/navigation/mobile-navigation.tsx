"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Heart } from "lucide-react";
import { navigationItems, donateNavItem, siteContactConfig, NavItem } from "./navigation-config";
import { Button } from "@/components/ui/button";

export const MobileNavigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const portalRoot = useSyncExternalStore(
    () => () => {},
    () => document.body,
    () => null,
  );
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const pathname = usePathname() || "";
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const toggleSection = (title: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Hamburger Trigger Button */}
      <div className="xl:hidden">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-drawer"
          aria-haspopup="dialog"
          aria-label={isOpen ? "Close main menu" : "Open main menu"}
          className="inline-flex h-12 w-12 shrink-0 touch-manipulation items-center justify-center rounded-lg border-2 border-primary/20 bg-surface text-primary shadow-xs transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <Menu className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>

      {/* Keep fixed layers outside the sticky, blurred header so they use the viewport as their containing block. */}
      {portalRoot && isOpen && createPortal(
        <div className="xl:hidden">
          <div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs transition-opacity duration-200"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          <div
            id="mobile-navigation-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-border bg-background shadow-2xl transition-transform duration-300 ease-in-out"
          >
        {/* Drawer Header */}
        <div className="flex h-18 items-center justify-between border-b border-border px-5">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 overflow-hidden rounded-full border border-border">
              <Image
                src="/images/logo/pranyus-logo.jpg"
                alt="PRANYUS Logo"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-bold text-sm text-foreground">PRANYUS</p>
              <p className="text-[11px] font-hindi text-muted-foreground">प्रणाम नर्मदा युवा संघ</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Navigation Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {navigationItems.map((item: NavItem) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isExpanded = Boolean(expandedSections[item.title]);
            const isActive =
              pathname === item.href ||
              (item.children && item.children.some((child) => pathname.startsWith(child.href)));

            if (!hasChildren) {
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between px-3 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px] ${
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <span>{item.title}</span>
                  {item.hindiTitle && (
                    <span className="text-xs font-hindi text-muted-foreground">
                      {item.hindiTitle}
                    </span>
                  )}
                </Link>
              );
            }

            return (
              <div key={item.title} className="rounded-lg border border-border/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleSection(item.title)}
                  aria-expanded={isExpanded}
                  className={`flex w-full items-center justify-between px-3 py-3 text-left text-base font-medium transition-colors min-h-[44px] ${
                    isActive
                      ? "bg-primary/5 text-primary font-semibold"
                      : "text-foreground hover:bg-muted/70"
                  }`}
                >
                  <div className="flex flex-col">
                    <span>{item.title}</span>
                    {item.hindiTitle && (
                      <span className="text-xs font-hindi text-muted-foreground">
                        {item.hindiTitle}
                      </span>
                    )}
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 text-muted-foreground ${
                      isExpanded ? "rotate-180 text-primary" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isExpanded && (
                  <div className="bg-surface-subtle/50 px-2 py-2 space-y-1 border-t border-border/40">
                    {item.children?.map((subItem) => {
                      const isSubActive = pathname === subItem.href;
                      return (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          onClick={handleLinkClick}
                          className={`flex flex-col p-2.5 rounded-md text-sm transition-colors min-h-[44px] ${
                            isSubActive
                              ? "bg-primary/15 text-primary font-semibold"
                              : "hover:bg-muted text-foreground/90"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{subItem.title}</span>
                            {subItem.badge && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                                {subItem.badge}
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                            {subItem.description}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Drawer Footer Actions */}
        <div className="border-t border-border p-5 space-y-3 bg-surface">
          <Link href={donateNavItem.href} onClick={handleLinkClick}>
            <Button
              variant="accent"
              size="lg"
              fullWidth
              leftIcon={<Heart className="h-4 w-4 fill-current text-foreground" />}
              className="font-bold text-foreground shadow-md min-h-[48px]"
            >
              Donate Now • दान करें
            </Button>
          </Link>
          <div className="text-center pt-1">
            <p className="text-[11px] text-muted-foreground">
              {siteContactConfig.headquarters}
            </p>
          </div>
        </div>
          </div>
        </div>,
        portalRoot,
      )}
    </>
  );
};
