import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { ASSETS } from "@/constants/assets";
import { STORAGE_KEYS } from "@/constants/config";
import { ROUTES } from "@/constants/routes";
import { STRINGS } from "@/constants/strings";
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
import { RouteThemeSync } from "@/components/common/RouteThemeSync";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-outfit",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: STRINGS.siteTitle,
  description: STRINGS.siteDescription,
  manifest: ASSETS.metadata.manifest,
  icons: {
    icon: [
      { url: ASSETS.icons.faviconIco, sizes: "48x48" },
      { url: ASSETS.icons.faviconSvg, type: "image/svg+xml" },
      { url: ASSETS.icons.favicon32, sizes: "32x32", type: "image/png" },
      { url: ASSETS.icons.favicon16, sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: ASSETS.icons.appleTouch, sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: ASSETS.icons.safariPinnedTab, color: "#E23744" },
    ],
  },
  openGraph: {
    title: STRINGS.siteTitle,
    description: STRINGS.siteDescription,
    images: [
      {
        url: ASSETS.images.social.openGraph,
        width: 1200,
        height: 630,
        alt: STRINGS.brandName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [ASSETS.images.social.openGraph],
  },
  other: {
    "msapplication-config": ASSETS.metadata.browserConfig,
  },
};

export const viewport: Viewport = {
  themeColor: "#E23744",
};

const LIGHT_ONLY_PATHS = JSON.stringify([
  ROUTES.home,
  ROUTES.about,
  ROUTES.contact,
  ROUTES.login,
  ROUTES.signup,
]);
const THEME_STORAGE_KEY = JSON.stringify(STORAGE_KEYS.theme);

const THEME_INIT_SCRIPT = `(function(){try{var p=window.location.pathname;var lightOnly=${LIGHT_ONLY_PATHS}.indexOf(p)!==-1;var k=${THEME_STORAGE_KEY};var t=localStorage.getItem(k);var d=!lightOnly&&(t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;if(d){r.classList.add('dark');r.setAttribute('data-theme','dark');}else{r.classList.remove('dark');r.setAttribute('data-theme','light');}}catch(e){}})();`;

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
