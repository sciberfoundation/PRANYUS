"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NavItem } from "./navigation-config";

interface NavigationDropdownProps {
  item: NavItem;
  pathname?: string;
}

export const NavigationDropdown: React.FC<NavigationDropdownProps> = ({
  item,
  pathname = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const dropdownId = `nav-dropdown-${item.title.toLowerCase().replace(/\s+/g, "-")}`;

  const isActive =
    pathname === item.href ||
    (item.children && item.children.some((child) => pathname.startsWith(child.href)));

  // Clear pending timer on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const openMenu = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const closeMenu = (immediate = false) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (immediate) {
      setIsOpen(false);
    } else {
      timeoutRef.current = setTimeout(() => {
        setIsOpen(false);
      }, 150); // Small grace period preventing accidental closure
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu(true);
      triggerRef.current?.focus();
    } else if (e.key === "ArrowDown" && !isOpen) {
      e.preventDefault();
      openMenu();
    }
  };

  // Close when focus completely moves outside this dropdown
  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!containerRef.current?.contains(e.relatedTarget as Node)) {
      closeMenu(true);
    }
  };

  const toggleMenu = () => {
    if (isOpen) {
      closeMenu(true);
    } else {
      openMenu();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={() => closeMenu(false)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        id={`${dropdownId}-trigger`}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={dropdownId}
        onClick={toggleMenu}
        className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-md transition-colors select-none ${
          isActive
            ? "text-dark-blue bg-ice-blue font-semibold"
            : "text-foreground hover:text-dark-blue hover:bg-ice-blue/70"
        } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
      >
        <span>{item.title}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-dark-blue" : "text-muted-foreground"
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Menu Panel */}
      {isOpen && (
        <div
          id={dropdownId}
          role="region"
          aria-labelledby={`${dropdownId}-trigger`}
          className="absolute left-0 top-full z-50 w-72 pt-2 sm:w-80 animate-in fade-in-0 zoom-in-95 duration-150"
        >
          <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-xl border border-border bg-white p-2 shadow-card-hover backdrop-blur-md">
            {item.children?.map((subItem) => {
              const isSubActive = pathname === subItem.href;
              return (
                <Link
                  key={subItem.href}
                  href={subItem.href}
                  onClick={() => closeMenu(true)}
                  className={`group flex flex-col p-3 rounded-lg transition-colors ${
                    isSubActive
                      ? "bg-ice-blue text-dark-blue"
                      : "hover:bg-pale-blue text-foreground"
                  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold group-hover:text-dark-blue transition-colors">
                      {subItem.title}
                    </span>
                    {subItem.badge && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-ice-blue text-dark-blue border border-light-blue">
                        {subItem.badge}
                      </span>
                    )}
                  </div>
                  {subItem.hindiTitle && (
                    <span className="text-xs font-hindi text-muted-foreground mt-0.5">
                      {subItem.hindiTitle}
                    </span>
                  )}
                  <p className="text-xs text-muted-foreground leading-snug mt-1 line-clamp-2">
                    {subItem.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
