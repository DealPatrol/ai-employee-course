import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { courseConfig } from "@/content/course.config";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: courseConfig.title,
    template: `%s · ${courseConfig.title}`,
  },
  description: courseConfig.description,
  openGraph: {
    title: courseConfig.title,
    description: courseConfig.description,
    type: "website",
    url: "/",
    siteName: courseConfig.title,
  },
  twitter: {
    card: "summary_large_image",
    title: courseConfig.title,
    description: courseConfig.description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
