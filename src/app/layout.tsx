import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site";

const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const title = "Swetha | Full Stack Developer & Software Engineer";
const description =
  "Portfolio of Swetha, Full Stack Developer and Software Engineer with backend engineering experience at Scopely — Java microservices, REST APIs, access control, caching and multiplayer game backends, plus React and TypeScript frontends.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Swetha — Portfolio",
  authors: [{ name: "Swetha", url: "https://github.com/Swetha-hub123" }],
  creator: "Swetha",
  keywords: [
    "Swetha",
    "Software Engineer",
    "Backend Engineering",
    "Game Backend Development",
    "React",
    "TypeScript",
    "Scopely",
    "Full Stack Developer",
    "REST APIs",
    "Microservices",
    "Java",
    "PHP",
    "Redis",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Swetha — Portfolio",
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#030303",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <body className="grain min-h-dvh overflow-x-clip">{children}</body>
    </html>
  );
}
