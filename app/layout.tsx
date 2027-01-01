import type { Metadata, Viewport } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const display = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-var",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://code-with-caleb.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Caleb — Frontend Developer & UI/UX Designer",
    template: "%s · Code With Caleb",
  },
  description:
    "Ashele Caleb Olusegun — frontend developer and UI/UX designer building modern, interactive digital experiences with React, Next.js and Three.js.",
  keywords: [
    "Caleb",
    "Ashele Caleb Olusegun",
    "frontend developer",
    "UI/UX designer",
    "React developer",
    "Next.js developer",
    "3D portfolio",
    "Nigeria developer",
  ],
  authors: [{ name: "Ashele Caleb Olusegun" }],
  creator: "Ashele Caleb Olusegun",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Code With Caleb",
    title: "Caleb — Frontend Developer & UI/UX Designer",
    description:
      "Building digital experiences that matter. An immersive 3D portfolio of frontend engineering and interface design.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Caleb — Frontend Developer & UI/UX Designer",
    description: "Building digital experiences that matter.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#f4f4f1" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `(function(){try{var t=localStorage.getItem("jack3d-theme")||"dark";document.documentElement.dataset.theme=t;var m=localStorage.getItem("jack3d-motion");if(m==="off")document.documentElement.dataset.motion="off";}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Ashele Caleb Olusegun",
              alternateName: "Caleb",
              jobTitle: "Frontend Developer & UI/UX Designer",
              url: siteUrl,
              sameAs: [
                "https://github.com/ashele1234",
                "https://linkedin.com/in/ashele-caleb-a30374300",
              ],
            }),
          }}
        />
      </head>
      <body className={`${display.variable} ${mono.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
