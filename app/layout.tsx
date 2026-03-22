import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tutero Studio — Create teaching resources with AI",
  description:
    "Create worksheets, lessons, and assessments in minutes with AI-powered tools designed for educators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
