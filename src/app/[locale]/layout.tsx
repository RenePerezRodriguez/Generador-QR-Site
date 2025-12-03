import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { NextIntlClientProvider } from 'next-intl';
import fs from 'fs';
import path from 'path';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;

  const title = "GeneradorQR.site - Crea y Escanea QRs Gratis";
  const description = "El mejor generador de códigos QR con diseños personalizados, logos y plantillas premium. Crea QRs para WiFi, VCard, Textos y más. ¡Totalmente gratis y seguro!";
  const url = `https://generadorqr.site/${locale}`;

  return {
    title: {
      default: title,
      template: `%s | GeneradorQR.site`
    },
    description: description,
    applicationName: "GeneradorQR.site",
    keywords: ["generador qr", "qr code generator", "crear qr", "qr gratis", "qr wifi", "qr vcard", "qr personalizado", "qr con logo"],
    authors: [{ name: "SafeSoft.tech", url: "https://safesoft.tech" }],
    creator: "SafeSoft.tech",
    publisher: "SafeSoft.tech",
    alternates: {
      canonical: url,
      languages: {
        'es': 'https://generadorqr.site/es',
        'en': 'https://generadorqr.site/en',
      },
    },
    openGraph: {
      title: title,
      description: description,
      url: url,
      siteName: "GeneradorQR.site",
      locale: locale,
      type: "website",
      images: [
        {
          url: '/assets/og-image.png',
          width: 1200,
          height: 630,
          alt: 'GeneradorQR.site Preview',
        }
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: ['/assets/og-image.png'],
      creator: "@safesoft_tech",
    },
    appleWebApp: {
      capable: true,
      title: "GeneradorQR.site",
      statusBarStyle: "default",
    },
    formatDetection: {
      telephone: false,
    },
    metadataBase: new URL('https://generadorqr.site'),
  };
}

import { LanguageRecommendation } from "@/components/LanguageRecommendation";

// ... existing imports

import { AppTour } from "@/components/AppTour";

// ... existing imports

import { GoogleAnalytics } from '@next/third-parties/google'
import { Clarity } from "@/components/Clarity";
import Script from 'next/script';

// ... existing imports

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  let messages = {};
  try {
    const messagesPath = path.join(process.cwd(), 'src', 'messages', `${locale}.json`);
    messages = JSON.parse(fs.readFileSync(messagesPath, 'utf8'));
  } catch (error) {
    console.error("Failed to load messages:", error);
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <meta name="google-adsense-account" content="ca-pub-5491655924522269" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <NextIntlClientProvider messages={messages}>
          <div className="titlebar" />
          <AppTour />
          <LanguageRecommendation />
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
        <GoogleAnalytics gaId="G-2H0J3972MP" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5491655924522269"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Clarity />
      </body>
    </html>
  );
}
