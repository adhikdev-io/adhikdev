import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-config";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Adhik Dev including web development, graphic design, and freelance services.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Adhik Dev",
    description:
      "Explore Adhik Dev's freelance projects in web development, graphic design, and digital solutions.",
    url: `${siteUrl}/projects`,
    type: "website",
    siteName: "Adhik Dev Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Projects by Adhik Dev",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Adhik Dev",
    description:
      "Explore Adhik Dev's freelance projects in web development, graphic design, and digital solutions.",
    images: ["/profile.jpg"],
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteUrl}/projects`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
