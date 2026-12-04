interface TagProps {
  label: string;
}

export function Tag({ label }: TagProps) {
  return (
    <span className="rounded-full border border-night-border bg-night-raised px-3 py-1 text-xs font-medium text-ink-muted transition-colors duration-200 hover:border-violet-glow/50 hover:text-violet-soft">
      {label}
    </span>
  );
}
