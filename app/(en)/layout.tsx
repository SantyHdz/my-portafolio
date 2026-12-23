import type { Metadata, Viewport } from "next";
import { copy, profile } from "@/lib/content";
import "@/app/globals.css";

const { title, description } = copy.en;

export const viewport: Viewport = { themeColor: "#071719" };

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description,
  alternates: { canonical: "/", languages: { en: "/", es: "/es" } },
  openGraph: { title, description, type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
