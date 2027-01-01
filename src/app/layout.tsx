import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const display = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const title = "kotcore. — Built out of curiosity.";
const description = "自分が使うために作った、個人開発のプロダクトへの入口。旅わり / Itinerary Archive / RPC。";

export const metadata: Metadata = {
  metadataBase: new URL("https://kotcore.dev"),
  title,
  description,
  alternates: { canonical: "https://kotcore.dev/" },
  openGraph: { title, description, url: "https://kotcore.dev/", siteName: "kotcore.", type: "website", locale: "ja_JP", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f7f4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={display.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
