import type { Metadata, Viewport } from "next";
import { Kanit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { MotionProvider } from "@/components/motion/MotionProvider";

// Only the weights the design actually uses — every extra weight is another
// font file the browser has to download before the page settles.
const display = Kanit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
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
    default: "Caleb — Frontend Developer",
    template: "%s · Caleb",
  },
  description:
    "Ashele Caleb Olusegun — frontend developer building clean, modern and responsive websites with great user experiences.",
  keywords: [
    "Caleb",
    "Ashele Caleb Olusegun",
    "frontend developer",
    "React developer",
    "portfolio",
    "Nigeria developer",
  ],
  authors: [{ name: "Ashele Caleb Olusegun" }],
  creator: "Ashele Caleb Olusegun",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Caleb",
    title: "Caleb — Frontend Developer",
    description: "Building digital experiences that matter.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Caleb — Frontend Developer",
    description: "Building digital experiences that matter.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
  width: "device-width",
  initialScale: 1,
};

const themeScript = `(function(){try{var t=localStorage.getItem("jack3d-theme")||"dark";document.documentElement.dataset.theme=t;var m=localStorage.getItem("jack3d-motion");if(m==="off")document.documentElement.dataset.motion="off";}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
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
              jobTitle: "Frontend Developer",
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
        <MotionProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
