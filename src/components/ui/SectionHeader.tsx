interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  titleId: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  titleId,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs font-medium tracking-wider text-[var(--accent)] px-2 py-0.5 rounded bg-[var(--accent-soft)] border border-[var(--accent-border)]">
          {index}
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
          {eyebrow}
        </span>
        <span className="hidden sm:block h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
      </div>
      <h2
        id={titleId}
        className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] max-w-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
