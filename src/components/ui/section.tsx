import React from "react";

export type SectionSpacing = "none" | "compact" | "default" | "generous";
export type SectionBackground = "default" | "surface" | "subtle" | "brand" | "secondary" | "dark";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: SectionSpacing;
  background?: SectionBackground;
  as?: "section" | "div" | "article" | "aside";
  className?: string;
  children: React.ReactNode;
}

const spacingClasses: Record<SectionSpacing, string> = {
  none: "py-0",
  compact: "py-8 sm:py-12",
  default: "py-12 sm:py-16 lg:py-20",
  generous: "py-16 sm:py-24 lg:py-28",
};

const backgroundClasses: Record<SectionBackground, string> = {
  default: "bg-background text-foreground",
  surface: "bg-surface text-foreground",
  subtle: "bg-surface-subtle text-foreground border-y border-border",
  brand: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  dark: "bg-[#1A261E] text-white",
};

export const Section: React.FC<SectionProps> = ({
  spacing = "default",
  background = "default",
  as: Component = "section",
  className = "",
  children,
  ...props
}) => {
  return (
    <Component
      className={`relative w-full ${spacingClasses[spacing]} ${backgroundClasses[background]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

