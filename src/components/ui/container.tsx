import React from "react";

export type ContainerSize = "narrow" | "default" | "wide" | "full";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  as?: "div" | "section" | "main" | "article" | "header" | "footer";
  className?: string;
  children: React.ReactNode;
}

const sizeClasses: Record<ContainerSize, string> = {
  narrow: "max-w-4xl", // For focused reading, editorial narratives, policies (~896px)
  default: "max-w-6xl", // Standard content width (~1152px)
  wide: "max-w-7xl", // Broad grid layouts, dashboards, galleries (~1280px)
  full: "w-full max-w-none", // Edge-to-edge with padding preserved
};

export const Container: React.FC<ContainerProps> = ({
  size = "default",
  as: Component = "div",
  className = "",
  children,
  ...props
}) => {
  return (
    <Component
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

