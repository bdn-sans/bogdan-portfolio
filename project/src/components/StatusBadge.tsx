interface StatusBadgeProps {
  label: string;
}

export function StatusBadge({ label }: StatusBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-glow/40 bg-violet-glow/10 px-3 py-1 text-xs font-medium text-violet-soft">
      <span className="h-1.5 w-1.5 rounded-full bg-violet-glow" aria-hidden="true" />
      {label}
    </span>
  );
}
