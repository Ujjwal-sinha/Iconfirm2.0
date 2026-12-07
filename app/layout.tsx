import type { Metadata, Viewport } from "next";
import { Sora, Source_Sans_3 } from "next/font/google";
import { headers } from "next/headers";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { site } from "@/lib/content";
import "./globals.css";

const display = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.shortName} | ${site.institute}`,
    template: `%s | ${site.shortName}`,
  },
  description: `${site.fullName}. ${site.dates}. Organised by the ${site.department}.`,
  icons: {
    icon: [{ url: "/brand/iconfirm.png", type: "image/png" }],
    apple: [{ url: "/brand/iconfirm.png", type: "image/png" }],
    shortcut: "/brand/iconfirm.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const h = await headers();
  const pathname = h.get("x-pathname") ?? "";
  const isPortal = pathname.startsWith("/portal");

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {!isPortal && <Navbar />}
        <main className="flex-1">{children}</main>
        {!isPortal && <Footer />}
      </body>
    </html>
  );
}
