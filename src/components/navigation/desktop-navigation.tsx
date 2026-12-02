"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems, NavItem } from "./navigation-config";
import { NavigationDropdown } from "./navigation-dropdown";

export const DesktopNavigation: React.FC = () => {
  const pathname = usePathname() || "";

  return (
    <nav
      aria-label="Main Navigation"
      className="hidden xl:flex items-center space-x-1"
    >
      {navigationItems.map((item: NavItem) => {
        if (item.children && item.children.length > 0) {
          return (
            <NavigationDropdown
              key={item.title}
              item={item}
              pathname={pathname}
            />
          );
        }

        const isActive = pathname === item.href;

        return (
          <Link
            key={item.title}
            href={item.href}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              isActive
                ? "text-dark-blue bg-ice-blue font-semibold"
                : "text-foreground hover:text-dark-blue hover:bg-ice-blue/70"
            } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
};
