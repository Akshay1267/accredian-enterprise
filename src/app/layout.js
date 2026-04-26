import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Accredian Enterprise | Next-Gen Corporate Training Solutions",
  description:
    "Transform your workforce with Accredian's enterprise-grade training programs in AI, Data Science, Product Management & Leadership. 10,000+ professionals trained. Trusted by Reliance, HCL, IBM & more.",
  keywords: [
    "corporate training",
    "enterprise learning",
    "AI training",
    "data science courses",
    "leadership development",
    "upskilling",
    "workforce transformation",
    "Gen AI training",
    "product management",
    "Accredian enterprise",
  ],
  authors: [{ name: "Accredian" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Accredian Enterprise | Next-Gen Corporate Training Solutions",
    description:
      "Transform your workforce with industry-leading training programs in AI, Data Science & Leadership. Trusted by Fortune 500 companies.",
    type: "website",
    url: "https://enterprise.accredian.com",
    siteName: "Accredian Enterprise",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accredian Enterprise | Corporate Training Solutions",
    description:
      "Transform your workforce with Accredian's enterprise-grade training programs. 10K+ professionals trained.",
    creator: "@accredian",
  },
  alternates: {
    canonical: "https://enterprise.accredian.com",
  },
};

// JSON-LD structured data for SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Accredian Enterprise",
  url: "https://enterprise.accredian.com",
  description:
    "Enterprise-grade corporate training solutions in AI, Data Science, Product Management, and Leadership.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9079-940-931",
    email: "enterprise@accredian.com",
    contactType: "sales",
  },
  sameAs: [
    "https://linkedin.com/company/accredian",
    "https://twitter.com/accredian",
    "https://youtube.com/accredian",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://logo.clearbit.com" />
        <link rel="dns-prefetch" href="https://logo.clearbit.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
