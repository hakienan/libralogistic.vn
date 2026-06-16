import type { Metadata } from "next";
import { Be_Vietnam_Pro, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const bvp = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-bvp",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tín Phát Logistics — Khai thuê hải quan & vận chuyển XNK",
  description:
    "Dịch vụ khai thuê hải quan và vận chuyển hàng hóa xuất nhập khẩu tại TP. Hồ Chí Minh và các tỉnh lân cận.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`${bvp.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
