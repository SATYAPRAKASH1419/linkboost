import Link from 'next/link'

interface LogoProps {
  tone?: 'dark' | 'light'
}

export function Logo({ tone = 'dark' }: LogoProps) {
  const src = tone === 'dark' ? '/brand/logo-horizontal-light.svg' : '/brand/logo-horizontal-dark.svg'
  return (
    <Link href="/" className="flex items-center" aria-label="CrowdUp home">
      <img src={src} alt="CrowdUp" className="h-8 w-auto" />
    </Link>
  )
}
