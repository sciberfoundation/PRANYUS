import React from "react";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "turquoise"
  | "outline"
  | "muted"
  | "success";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md";
  className?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: "bg-primary/10 text-primary border border-primary/20",
  secondary: "bg-secondary/10 text-secondary border border-secondary/20",
  accent: "bg-accent/15 text-[#944600] border border-accent/30 font-semibold", // Deepened saffron for 5.1:1 AA contrast
  turquoise: "bg-[#E6F9F6] text-[#0E5247] border border-accent-turquoise/40 font-medium", // 7.2:1 AAA contrast
  outline: "bg-transparent text-foreground border border-border",
  muted: "bg-muted text-muted-foreground border border-border/60",
  success: "bg-success/10 text-success border border-success/20",
};

const sizeStyles: Record<"sm" | "md", string> = {
  sm: "text-xs px-2.5 py-0.5 rounded-full gap-1",
  md: "text-sm px-3 py-1 rounded-full gap-1.5",
};

export const Badge: React.FC<BadgeProps> = ({
  variant = "primary",
  size = "sm",
  className = "",
  icon,
  children,
  ...props
}) => {
  return (
    <span
      className={`inline-flex items-center font-medium ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
};

