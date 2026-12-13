import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLElement> {
  as?: "div" | "article" | "section" | "aside";
  surface?: "light" | "dark" | "canvas";
  children: React.ReactNode;
}

const SURFACE_CLASSES = {
  light: "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)]",
  canvas: "border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-text-primary)]",
  dark: "border-[var(--color-dark-border)] bg-[var(--color-dark-surface)] text-[var(--color-dark-text-primary)]",
} as const;

export function Card({
  as: Tag = "div",
  surface = "light",
  className = "",
  children,
  ...rest
}: CardProps) {
  return (
    <Tag
      data-theme={surface === "dark" ? "dark" : undefined}
      className={`rounded-2xl border p-6 ${SURFACE_CLASSES[surface]} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
