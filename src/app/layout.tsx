import type { Metadata, Viewport } from "next";
import {
  Be_Vietnam_Pro,
  Charm,
  Cormorant_Garamond,
  Lora,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const charm = Charm({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "700"],
  variable: "--font-charm",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F1F3EC",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_ORIGIN || "http://127.0.0.1:3000"),
  title: "Thiệp Mời Cưới Điện Tử",
  description:
    "Trải nghiệm thiệp mời cưới điện tử phong cách Sage Green editorial tinh tế và trang trọng.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      data-theme="sage-editorial"
      className={`${cormorant.variable} ${lora.variable} ${beVietnamPro.variable} ${charm.variable}`}
    >
      <body className="antialiased selection:bg-[var(--accent-wax)] selection:text-[var(--ink-inverse)]">
        {children}
      </body>
    </html>
  );
}
