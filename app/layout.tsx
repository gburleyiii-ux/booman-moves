import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Booman Moves - Dance to the Beat. Go Viral.",
  description: "Create fire dance videos with exclusive Booman tracks. AI choreography. Instant social sharing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
