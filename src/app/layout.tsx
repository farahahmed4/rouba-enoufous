import type { Metadata, Viewport } from "next";
import { Cairo, Amiri } from "next/font/google";
import PwaManager from "@/components/PwaManager";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

export const viewport: Viewport = {
  themeColor: "#5B1115",
};

export const metadata: Metadata = {
  title: "رُبى النفوس · نادي كوانتا العلمي",
  description:
    "مشروعٌ إصلاحيٌّ تربويٌّ يُعنى ببناء الفتاة المسلمة المتوازنة إيمانيًّا وفكريًّا وعلميًّا. نادي كوانتا العلمي، جامعة الجزائر 1.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    title: "رُبى النفوس",
    statusBarStyle: "default",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${amiri.variable}`}>
      <body className={cairo.className}>
        {children}
        <PwaManager />
      </body>
    </html>
  );
}
