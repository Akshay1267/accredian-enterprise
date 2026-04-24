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
    "Transform your workforce with Accredian's enterprise-grade training programs. Tailored solutions in AI, Data Science, Product Management, and Leadership for forward-thinking organizations.",
  keywords: [
    "corporate training",
    "enterprise learning",
    "AI training",
    "data science courses",
    "leadership development",
    "upskilling",
  ],
  openGraph: {
    title: "Accredian Enterprise | Next-Gen Corporate Training",
    description:
      "Transform your workforce with industry-leading training programs.",
    type: "website",
    url: "https://enterprise.accredian.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
