import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dyaneshwar AI",
  description: "AI Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}