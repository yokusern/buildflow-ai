import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuildFlow AI — 建設見積を自動化する",
  description: "PDF図面をアップロードするだけ。AIが資材の積算・市場価格照合・下請け業者への相見積依頼まで一括処理。",
  openGraph: {
    title: "BuildFlow AI — 建設見積を自動化する",
    description: "PDF図面をアップロードするだけ。AIが資材積算・相見積依頼を自動処理。",
    url: "https://buildflow-ai.vercel.app",
    siteName: "BuildFlow AI",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
