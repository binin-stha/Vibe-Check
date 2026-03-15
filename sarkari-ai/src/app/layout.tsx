import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SarkariAI — Nepal Government Service Assistant",
  description:
    "AI-powered assistant that helps Nepali citizens navigate government services. Get information about required documents, office locations, fees, and processing times for passport, citizenship, driving license, and more.",
  keywords: [
    "Nepal",
    "government services",
    "passport",
    "citizenship",
    "driving license",
    "SarkariAI",
    "सरकारी",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
