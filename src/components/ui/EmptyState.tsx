import React from "react";

interface EmptyStateProps {
  title: string;
  body?: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, body, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center">
      <span className="star-motif" aria-hidden="true" />
      <h2 className="display-font text-2xl font-semibold">{title}</h2>
      {body && <p className="max-w-md text-sm text-[var(--color-text-secondary)]">{body}</p>}
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
