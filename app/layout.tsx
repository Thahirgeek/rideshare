import { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RideShare - Share Your Ride",
  description: "Find and share rides going your way",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
