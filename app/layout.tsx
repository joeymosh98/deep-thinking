import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tutero AI — Create anything. Teach everything.",
  description:
    "The AI teaching design platform that turns your ideas into curriculum-aligned resources — lessons, worksheets, assessments, and more — in minutes. For any subject. For any student. Free for every teacher.",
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
