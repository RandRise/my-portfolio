import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/profile";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://my-portfolio-beta-eight-50.vercel.app"),
  title: `${profile.name} — ${profile.role}`,
  description: profile.summary,
  keywords: ["AI Software Engineer", "RAG", "LLM Applications", "Backend", "C#", ".NET", "Python", "OpenAI", "PostgreSQL", "Dubai"],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.summary,
  },
  twitter: { card: "summary_large_image", title: `${profile.name} — ${profile.role}`, description: profile.summary },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}><body>{children}</body></html>;
}
