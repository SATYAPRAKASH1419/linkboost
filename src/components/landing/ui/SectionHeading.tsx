interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  eyebrowClassName?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  eyebrowClassName = "text-brand",
  titleClassName = "text-ink",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "items-start";

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
      <p
        className={`font-mono text-xs font-medium uppercase tracking-[0.2em] ${eyebrowClassName}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] ${titleClassName}`}
      >
        {title}
      </h2>
    </div>
  );
}
