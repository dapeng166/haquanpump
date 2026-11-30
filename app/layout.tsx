import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { company, siteConfig } from "@/lib/site";
import { getProductSeries } from "@/lib/wordpress";
import { defaultLocale } from "@/lib/i18n/config";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GoogleTranslateLoader } from "@/components/layout/GoogleTranslate";
import { BrandTranslationFix } from "@/components/layout/BrandTranslationFix";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: siteConfig.defaultTitle,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.defaultDescription,
  keywords: [
    "sewage pump manufacturer",
    "sewage pump",
    "submersible sewage pump",
    "stainless steel sewage pump",
    "ZW self-priming pump",
    "grinder cutter sewage pump",
    "high-head sewage pump",
    "WILDEN AODD diaphragm pump",
    "QBY diaphragm pump",
    "metering pump",
    "QDX QD submersible pump",
    "IHG IRG IHW IRW pipeline pump",
    "China sewage pump supplier",
  ],
  authors: [{ name: company.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: company.shortName,
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    url: company.url,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: company.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    images: [siteConfig.ogImage],
  },
  // max-image-preview:large lets Google show a big thumbnail beside results.
  robots: { index: true, follow: true, "max-image-preview": "large", googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  // Search Console ownership verification (Google + Yandex).
  verification: {
    google: "8tRFB2QF-m6vSDXQUkxA4seKvaRQAq8ZW7MkyMKTFFk",
    yandex: "d1c9fc88e915ea7b",
    // Pinterest domain verification (renders <meta name="p:domain_verify">).
    other: { "p:domain_verify": "b143a46e82793182381a6b64714e3738" },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  // Allow zooming for accessibility; cap initial layout to device width.
  maximumScale: 5,
};

// Google Translate rewrites text nodes (wrapping them in <font> tags). When
// React later reconciles the DOM during a client navigation it can try to
// remove/insert nodes whose parent has changed, throwing a NotFoundError and
// crashing the app ("client-side exception"). This guard makes removeChild /
// insertBefore no-op gracefully on a parent mismatch — the standard, safe fix
// for using a third-party translator alongside React. It runs before hydration.
const REACT_TRANSLATE_FIX = `
(function () {
  if (typeof Node !== 'function' || !Node.prototype) return;
  var removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function (child) {
    if (child && child.parentNode !== this) return child;
    return removeChild.apply(this, arguments);
  };
  var insertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (newNode, referenceNode) {
    if (referenceNode && referenceNode.parentNode !== this) return newNode;
    return insertBefore.apply(this, arguments);
  };
})();
`;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Real product series for the footer (live from WordPress, ISR-cached).
  // Defensive: a CMS problem here must never break every page.
  let series: Awaited<ReturnType<typeof getProductSeries>> = [];
  try {
    series = await getProductSeries();
  } catch {
    series = [];
  }
  // English is the source language; the Google-powered switcher translates the
  // whole page on demand and manages text direction for RTL languages.
  return (
    <html
      lang={defaultLocale}
      dir="ltr"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased">
        {/* Runs before hydration — guards React against Google Translate's DOM edits. */}
        <script dangerouslySetInnerHTML={{ __html: REACT_TRANSLATE_FIX }} />
        {/* Site-wide Organization structured data (helps search + AI identify Haquan). */}
        <OrganizationJsonLd />
        <I18nProvider initialLocale={defaultLocale}>
          <Header />
          <main>{children}</main>
          <Footer series={series} />
          <WhatsAppButton />
          <GoogleTranslateLoader />
          {/* Corrects Google Translate's 哈昆 → 哈泉 brand mistranslation. */}
          <BrandTranslationFix />
        </I18nProvider>
      </body>
    </html>
  );
}
