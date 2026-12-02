import React from "react";

export type HeadingAlignment = "left" | "center" | "right";

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: HeadingAlignment;
  invert?: boolean; // For Deep Navy / Dark Blue brand sections
  className?: string;
  headingTag?: "h1" | "h2" | "h3";
}

const alignClasses: Record<HeadingAlignment, { wrapper: string; text: string; maxW: string }> = {
  left: {
    wrapper: "text-left items-start",
    text: "text-left",
    maxW: "max-w-3xl",
  },
  center: {
    wrapper: "text-center items-center mx-auto",
    text: "text-center",
    maxW: "max-w-2xl mx-auto",
  },
  right: {
    wrapper: "text-right items-end ml-auto",
    text: "text-right",
    maxW: "max-w-3xl ml-auto",
  },
};

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
  className = "",
  headingTag: HeadingComponent = "h2",
  ...props
}) => {
  const currentAlign = alignClasses[align];

  return (
    <div
      className={`flex flex-col space-y-3 mb-8 sm:mb-12 ${currentAlign.wrapper} ${className}`}
      {...props}
    >
      {eyebrow && (
        <span
          className={`text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full w-fit ${
            invert
              ? "bg-white/15 text-white border border-light-blue/40"
              : "bg-ice-blue text-dark-blue border border-light-blue"
          }`}
        >
          {eyebrow}
        </span>
      )}

      <HeadingComponent
        className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight ${
          invert ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </HeadingComponent>

      {description && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${currentAlign.maxW} ${
            invert ? "text-ice-blue/90" : "text-muted-foreground"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
