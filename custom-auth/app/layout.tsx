import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgenticDev Nexus | Enterprise Auth Gateway",
  description: "Secure user authentication portal for AgenticDev Nexus 2.0 multi-agent developer system.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-background text-foreground font-mono">
        {children}
      </body>
    </html>
  );
}
