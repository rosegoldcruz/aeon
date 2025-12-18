import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AEON OS",
  description: "Advanced Efficient Optimized Network",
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
