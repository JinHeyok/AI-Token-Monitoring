import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AppGnb from "@/components/app-gnb";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Token Monitoring",
  description: "Claude Code와 Codex 사용량 모니터링 대시보드",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppGnb />
        {children}
      </body>
    </html>
  );
}
