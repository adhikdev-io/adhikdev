import type React from "react";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { getSiteUrl } from "@/lib/site-config";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import BackgroundEffect from "@/components/background-effect";
import { Analytics } from "@vercel/analytics/next";
import CustomCursor from "@/components/custom-cursor";
import { CursorProvider } from "@/context/cursor-context";
import Chatbot from "@/components/chatbot";
import LenisProvider from "@/components/lenis-provider";

// Preload fonts to ensure they're available
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: true,
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  preload: true,
  display: "swap",
});

const siteUrl = getSiteUrl();
const seoTitle = "Adhik Dev | Freelancer & Web Developer";
const seoDescription =
  "Adhik Dev portfolio showcasing web development, graphic design, and freelance services. AI-powered solutions for small businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seoTitle,
    template: "%s | Adhik Dev",
  },
  description: seoDescription,
  applicationName: "Adhik Dev Portfolio",
  creator: "Adhik Dev",
  publisher: "Adhik Dev",
  authors: [{ name: "Adhik Dev", url: siteUrl }],
  keywords: [
    "Adhik",
    "Adhik Dev",
    "adhikdev",
    "adhikdev-io",
    "Adhik developer",
    "Adhik Dev portfolio",
    "web developer",
    "freelancer",
    "graphic design",
    "email marketing",
    "Adhik Dev projects",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    url: siteUrl,
    siteName: "Adhik Dev Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Adhik Dev Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adhik Dev | Freelancer & Web Developer",
    description: seoDescription,
    images: ["/profile.jpg"],
  },
  generator: "v0.dev",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Adhik Dev Portfolio",
    url: siteUrl,
    inLanguage: "en-US",
    description: seoDescription,
    publisher: {
      "@type": "Person",
      name: "Adhik Dev",
      url: siteUrl,
    },
  };

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Adhik Dev",
    alternateName: ["adhikdev-io", "Adhik Developer"],
    description: seoDescription,
    url: siteUrl,
    image: `${siteUrl}/profile.jpg`,
    jobTitle: "Freelancer & Web Developer",
    email: "mailto:adhikdev.io@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ernakulam",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    mainEntityOfPage: siteUrl,
    knowsAbout: [
      "Web Development",
      "Freelancing",
      "Graphic Design",
      "Email Marketing",
      "HTML5",
      "CSS",
      "Tailwind CSS",
      "React.js",
      "JavaScript",
    ],
    sameAs: [
      "https://github.com/adhikdev-io",
      "https://www.linkedin.com/in/adhik-dev-i-r-4b93ab432/",
      "https://www.instagram.com/aa_dhik.hhh_/",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to improve font loading performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}
        suppressHydrationWarning
      >
        <LenisProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <CursorProvider>
              <BackgroundEffect />
              <Analytics />
              {children}
              <CustomCursor />
              <Chatbot />
              <Toaster />
            </CursorProvider>
          </ThemeProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
