import Link from "next/link";
import {
  siDiscord,
  siFacebook,
  siInstagram,
  siPinterest,
  siSpotify,
  siSubstack,
  siTelegram,
  siThreads,
  siTwitch,
  siWhatsapp,
  siX,
  siYoutube,
  type SimpleIcon,
} from "simple-icons";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function PageHero({
  eyebrow,
  titleLines,
  lead,
}: {
  eyebrow: string;
  titleLines: readonly string[];
  lead: string;
}) {
  return (
    <section className="pb-14 pt-10 sm:pb-20 sm:pt-16">
      <Container>
        <p className="animate-rise font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand">
          {eyebrow}
        </p>
        <h1 className="mt-5 animate-rise font-display text-[clamp(2.5rem,7vw,6rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] text-ink [animation-delay:100ms]">
          {titleLines.map((line, index) => (
            <span
              key={line}
              className={`block ${index === titleLines.length - 1 && titleLines.length > 1 ? "text-brand" : ""}`}
            >
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-8 max-w-2xl animate-rise text-xl leading-relaxed text-text-secondary [animation-delay:200ms] sm:text-2xl sm:leading-relaxed">
          {lead}
        </p>
      </Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  eyebrowClassName = "text-brand",
  titleClassName = "text-ink",
}: {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  eyebrowClassName?: string;
  titleClassName?: string;
}) {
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

type ButtonVariant = "brand" | "ink" | "light" | "outline";
type ButtonSize = "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  brand: "bg-brand text-white [--fill:var(--color-brand-hover)]",
  ink: "bg-ink text-white [--fill:var(--color-wine)]",
  light: "bg-white text-[#292326] [--fill:#292326] hover:text-white",
  outline:
    "border border-current/25 text-current [--fill:var(--color-brand)] hover:border-brand hover:text-white",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

export const buttonBaseClasses =
  "group fill-hover inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[transform,color,border-color] duration-300 ease-out-quart active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function buttonClasses(
  variant: ButtonVariant = "brand",
  size: ButtonSize = "md",
) {
  return `${buttonBaseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]}`;
}

export function ButtonArrow() {
  return (
    <span
      aria-hidden="true"
      className="transition-transform duration-500 ease-out-quart group-hover:translate-x-1"
    >
      →
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "brand",
  size = "md",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${buttonClasses(variant, size)} ${className}`}
    >
      {children}
    </Link>
  );
}

export const PLATFORM_ICONS = {
  instagram: siInstagram,
  youtube: siYoutube,
  x: siX,
  spotify: siSpotify,
  whatsapp: siWhatsapp,
  threads: siThreads,
  facebook: siFacebook,
  telegram: siTelegram,
  discord: siDiscord,
  twitch: siTwitch,
  pinterest: siPinterest,
  substack: siSubstack,
} satisfies Record<string, SimpleIcon>;

export type PlatformKey = keyof typeof PLATFORM_ICONS;

export function PlatformIcon({
  platform,
  ...rest
}: {
  platform: PlatformKey;
  color?: "brand" | "current";
  className?: string;
}) {
  return <BrandIcon icon={PLATFORM_ICONS[platform]} {...rest} />;
}

export function BrandIcon({
  icon,
  color = "brand",
  className = "h-5 w-5",
}: {
  icon: SimpleIcon;
  color?: "brand" | "current";
  className?: string;
}) {
  return (
    <svg
      role="img"
      aria-label={icon.title}
      viewBox="0 0 24 24"
      className={className}
      fill={color === "brand" ? `#${icon.hex}` : "currentColor"}
    >
      <path d={icon.path} />
    </svg>
  );
}
