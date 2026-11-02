import React from "react";

export type CardVariant = "default" | "subtle" | "outline" | "elevated";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
  default: "bg-surface text-foreground border border-border shadow-xs",
  subtle: "bg-surface-subtle text-foreground border border-border/80",
  outline: "bg-transparent text-foreground border-2 border-border",
  elevated: "bg-surface text-foreground border border-border/60 shadow-md",
};

const paddingClasses: Record<CardPadding, string> = {
  none: "p-0",
  sm: "p-4 sm:p-5",
  md: "p-6 sm:p-8",
  lg: "p-8 sm:p-10",
};

export const Card: React.FC<CardProps> = ({
  variant = "default",
  padding = "md",
  interactive = false,
  className = "",
  children,
  ...props
}) => {
  const interactiveClasses = interactive
    ? "transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-primary/40 cursor-pointer"
    : "";

  return (
    <div
      className={`rounded-xl overflow-hidden ${variantClasses[variant]} ${paddingClasses[padding]} ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = "",
  children,
  ...props
}) => {
  return (
    <div className={`flex flex-col space-y-1.5 mb-4 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement> & { as?: "h2" | "h3" | "h4" | "h5" }> = ({
  as: Component = "h3",
  className = "",
  children,
  ...props
}) => {
  return (
    <Component
      className={`text-xl font-bold tracking-tight text-foreground ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
  className = "",
  children,
  ...props
}) => {
  return (
    <p className={`text-sm text-muted-foreground leading-relaxed ${className}`} {...props}>
      {children}
    </p>
  );
};

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = "",
  children,
  ...props
}) => {
  return (
    <div className={`space-y-3 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className = "",
  children,
  ...props
}) => {
  return (
    <div className={`mt-6 pt-4 border-t border-border flex items-center justify-between gap-3 ${className}`} {...props}>
      {children}
    </div>
  );
};

