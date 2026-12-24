interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  subtitle?: string;
  align?: "center" | "left";
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  heading,
  subtitle,
  align = "center",
  dark = false,
}: SectionHeaderProps) {
  const isCentered = align === "center";
  return (
    <div
      className={
        isCentered
          ? "text-center max-w-2xl mx-auto mb-12 md:mb-16"
          : "text-left max-w-2xl mb-10 md:mb-14"
      }
    >
      <p
        className={`text-xs font-medium tracking-[0.2em] uppercase ${
          dark
            ? "text-[var(--accent-film-amber)]"
            : "text-[var(--accent-brass-text)]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display font-normal leading-[1.22] mt-3 tracking-[0.01em] ${
          dark ? "text-[var(--ink-inverse)]" : "text-[var(--ink-primary)]"
        }`}
        style={{ fontSize: "clamp(1.95rem, 3.8vw, 3.1rem)" }}
      >
        {heading}
      </h2>
      <div
        className={`w-12 h-px bg-[var(--accent-brass-foil)] mt-5 ${
          isCentered ? "mx-auto" : ""
        }`}
        aria-hidden="true"
      />
      {subtitle ? (
        <p
          className={`font-editorial italic mt-5 text-[15px] md:text-[17px] leading-[1.7] ${
            dark
              ? "text-[color-mix(in_srgb,var(--ink-inverse)_82%,transparent)]"
              : "text-[var(--ink-secondary)]"
          } ${isCentered ? "max-w-xl mx-auto" : "max-w-xl"}`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
