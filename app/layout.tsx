import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Providers } from "@/components/smooth-scroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Santiago Hernandez – Full-Stack Developer & AI Automation",
  description:
    "Full-stack developer from Colombia. React, Next.js, TypeScript, Python (FastAPI) and AI workflow automation with n8n. Available for remote work.",
  openGraph: {
    title: "Santiago Hernandez – Full-Stack Developer & AI Automation",
    description: "I build web apps, APIs and automations. Available for remote work.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
