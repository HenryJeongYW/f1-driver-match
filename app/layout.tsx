import type { Metadata } from "next";
import { Orbitron } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-orbitron-var",
});

export const metadata: Metadata = {
  title: "내 F1 드라이버는 누구? | F1 드라이버 궁합 테스트",
  description:
    "2026 F1 그리드 25명 중 나와 가장 잘 맞는 드라이버는? 10가지 F1 상황으로 알아보는 내 F1 입덕 드라이버.",
  openGraph: {
    title: "내 F1 드라이버는 누구?",
    description: "10가지 F1 상황으로 알아보는 나와 딱 맞는 F1 드라이버",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={orbitron.variable}>
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
