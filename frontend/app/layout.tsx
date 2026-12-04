import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Papa-Project Komuniti — Gig Pasukan Berkomisen",
  description:
    "Komuniti profesional untuk ambil gig B2B dan kongsi komisen secara adil, disokong ejen AI berbilang (multi-agent).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ms">
      <body>{children}</body>
    </html>
  );
}
