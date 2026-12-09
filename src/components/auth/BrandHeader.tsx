import { ASSETS } from "@/lib/constants/assetConstants";

interface BrandHeaderProps {
  className?: string;
}

export function BrandHeader({ className = "mb-4" }: BrandHeaderProps) {
  return (
    <div className={`flex items-center justify-center shrink-0 ${className}`}>
      <img
        src={ASSETS.brand.logoHorizontalLight}
        alt="CrowdUp"
        className="h-8 w-auto"
      />
    </div>
  );
}
