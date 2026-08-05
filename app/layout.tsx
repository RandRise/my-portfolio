import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rand Issa — AI & Full-Stack Engineer",
  description: "AI and full-stack engineer building intelligent products, scalable backends, and polished web experiences.",
  keywords: ["AI Engineer", "Full-Stack Engineer", "RAG", "LLM", "React", "Python", "Dubai"],
  openGraph: {
    title: "Rand Issa — AI & Full-Stack Engineer",
    description: "Intelligent products. Built end to end.",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Rand Issa, AI and Full-Stack Engineer" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}><body>{children}</body></html>;
}
