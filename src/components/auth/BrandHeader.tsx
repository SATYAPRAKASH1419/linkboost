interface BrandHeaderProps {
  className?: string
}

export function BrandHeader({ className = 'mb-4' }: BrandHeaderProps) {
  return (
    <div className={`flex items-center justify-center shrink-0 ${className}`}>
      <img src="/brand/logo-horizontal-light.svg" alt="CrowdUp" className="h-8 w-auto" />
    </div>
  )
}
