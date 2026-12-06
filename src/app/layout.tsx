import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import {
  DM_Sans,
  Inter,
  JetBrains_Mono,
  Lora,
  Nunito,
  Outfit,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Raleway,
  Space_Mono,
} from "next/font/google";
import "./globals.css";
import { RouteThemeSync } from "@/components/theme/RouteThemeSync";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-outfit" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-space-mono" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta" });

export const metadata: Metadata = {
  title: "CrowdUp — Share once. Grow everywhere.",
  description: "One link that showcases your products, captures leads and accepts UPI, with per-post analytics across every platform.",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [{ rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#E23744" }],
  },
  openGraph: {
    title: "CrowdUp — Share once. Grow everywhere.",
    description: "One link that showcases your products, captures leads and accepts UPI, with per-post analytics across every platform.",
    images: [{ url: "/og-image-1200x630.png", width: 1200, height: 630, alt: "CrowdUp" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image-1200x630.png"],
  },
  other: {
    "msapplication-config": "/browserconfig.xml",
  },
};

export const viewport: Viewport = {
  themeColor: "#E23744",
};

const THEME_INIT_SCRIPT = `(function(){try{var p=window.location.pathname;var lightOnly=p==='/'||p==='/about'||p==='/contact'||p==='/login'||p==='/signup';var k='crowdup-theme';var t=localStorage.getItem(k);var d=!lightOnly&&(t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;if(d){r.classList.add('dark');r.setAttribute('data-theme','dark');}else{r.classList.remove('dark');r.setAttribute('data-theme','light');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} ${dmSans.variable} ${playfairDisplay.variable} ${spaceMono.variable} ${lora.variable} ${raleway.variable} ${nunito.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-surface-app text-text-primary">
        <Suspense fallback={null}>
          <RouteThemeSync />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
