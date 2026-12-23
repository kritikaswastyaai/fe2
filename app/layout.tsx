import type { Metadata } from "next";
import "@/styles/tokens.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "FE-02 — Look: colour, type, a pattern for every program",
  description: "Swastya design system review: colours, type, motion and the 84-day pattern, in both looks.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
