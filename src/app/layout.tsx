import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Connor Chung",
  description: "Model & Creative — Los Angeles",
  openGraph: {
    title: "Connor Chung",
    description: "Model & Creative — Los Angeles",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
