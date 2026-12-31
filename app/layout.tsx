import type { Metadata, Viewport } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { TabNavigation } from "@/components/TabNavigation";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { GoogleAnalytics } from "@next/third-parties/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://sakamura.dev"),
  title: {
    default: "Kusuke SAKAMURA",
    template: "%s | Kusuke SAKAMURA",
  },
  description:
    "Kusuke SAKAMURA, a designer, developer and artist based in Tokyo.",
  openGraph: {
    title: "Kusuke SAKAMURA / 坂村 空介",
    description:
      "Kusuke SAKAMURA, a designer, developer, artist based in Tokyo.",
    url: "https://sakamura.dev",
    siteName: "Kusuke SAKAMURA",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/ogp.png",
        width: 1200,
        height: 630,
        alt: "Kusuke SAKAMURA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kusuke SAKAMURA",
    description:
      "Kusuke SAKAMURA, a designer, developer and artist based in Tokyo.",
    images: ["/ogp.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html
      lang="ja"
      className={`${inter.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg-primary">
        {gaId && <GoogleAnalytics gaId={gaId} />}
        <LanguageProvider>
          <div className="flex flex-col lg:flex-row min-h-screen">
            <div className="sticky top-0 z-50 lg:contents bg-bg-primary">
              <aside className="w-full lg:w-80 lg:h-screen p-6 lg:p-8 shrink-0 lg:sticky lg:top-0 lg:overflow-y-auto bg-bg-primary z-40 lg:flex lg:flex-col">
                <Header />
              </aside>
              <div className="lg:hidden">
                <TabNavigation />
              </div>
            </div>
            <main className="flex-1 flex flex-col min-w-0">
              <div className="hidden lg:block sticky top-0 z-50">
                <TabNavigation />
              </div>
              <div className="flex-1 p-6 lg:p-8 lg:pt-0 pt-0">{children}</div>
              <Footer />
            </main>
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
