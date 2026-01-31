import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coral Tasks",
  description: "A task board for Surfside and Coral collaboration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-100 min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
