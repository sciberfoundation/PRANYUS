import React from "react";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "sky"
  | "light"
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
  primary: "bg-ice-blue text-dark-blue border border-light-blue font-semibold",
  secondary: "bg-pale-blue text-navy border border-border font-semibold",
  sky: "bg-sky/25 text-navy border border-sky/60 font-semibold",
  light: "bg-light-blue/50 text-navy border border-light-blue font-semibold",
  outline: "bg-white text-foreground border border-border",
  muted: "bg-muted text-muted-foreground border border-border",
  success: "bg-success/10 text-success border border-success/25",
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
