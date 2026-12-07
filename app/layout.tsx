import type { Metadata, Viewport } from "next";
import { Anton, DM_Sans } from "next/font/google";
import { siteContent } from "@/data/content";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#120A10",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.seo.siteUrl),
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  keywords: [
    "Samia Jannat",
    "Brand Marketing",
    "Digital Marketing",
    "Jagannath University",
    "Campus Ambassador",
    "Dacoit of Excellence",
    "10 Minute School",
    "Dhaka Bangladesh",
  ],
  authors: [{ name: "Samia Jannat" }],
  openGraph: {
    type: "profile",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    url: siteContent.seo.siteUrl,
    siteName: "Samia Jannat",
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Samia Jannat",
    url: siteContent.seo.siteUrl,
    image: `${siteContent.seo.siteUrl}/samia-dp.jpg`,
    email: `mailto:${siteContent.contact.email}`,
    jobTitle: "Brand & Digital Marketing Strategist",
    description: siteContent.hero.tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "BD",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Jagannath University",
      },
      {
        "@type": "EducationalOrganization",
        name: "Dhaka City College",
      },
    ],
    sameAs: [siteContent.contact.linkedin, siteContent.contact.facebook],
    knowsLanguage: siteContent.languages.map((lang) => lang.name),
  };

  return (
    <html
      lang="en"
      className={`${anton.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#120A10] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#FF2E93] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#120A10]"
        >
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
