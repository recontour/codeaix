import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeAix - AI Code Explainer",
  description:
    "Get AI-powered code explanations tailored to your skill level. Master any programming language from basics to advanced patterns.",
  keywords: [
    "code explanation",
    "programming",
    "AI",
    "learning",
    "developer tools",
  ],
  authors: [{ name: "CodeAix Team" }],
  openGraph: {
    title: "CodeAix - Understand Any Code",
    description: "AI-powered code explanations for all skill levels",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body className="bg-slate-950 text-slate-50 antialiased">{children}</body>
    </html>
  );
}
