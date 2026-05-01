import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CourseBridge",
  description: "An agentic study copilot for translating and explaining course materials."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
