import Link from "next/link";
import { ASSETS } from "@/lib/constants/assetConstants";

interface LogoProps {
  tone?: "dark" | "light";
}

export function Logo({ tone = "dark" }: LogoProps) {
  const src =
    tone === "dark"
      ? ASSETS.brand.logoHorizontalLight
      : ASSETS.brand.logoHorizontalDark;
  return (
    <Link href="/" className="flex items-center" aria-label="CrowdUp home">
      <img src={src} alt="CrowdUp" className="h-8 w-auto" />
    </Link>
  );
}
