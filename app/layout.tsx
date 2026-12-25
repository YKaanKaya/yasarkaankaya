import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource-variable/fraunces/full.css";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Script from "next/script";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yasarkaankaya.com"),
  title: "Kaan Kaya — Data Scientist · Agentic AI & Decision Systems",
  description:
    "Data Scientist in Amazon Operations building self-healing agentic systems with Strands Agents and AWS AgentCore, explainable machine learning, and causal decision platforms.",
  keywords: [
    "Kaan Kaya",
    "Yasar Kaan Kaya",
    "Data Scientist",
    "Applied Scientist",
    "Agentic AI",
    "Strands Agents",
    "AWS AgentCore",
    "Self-Healing Agents",
    "Multimodal AI",
    "Causal Inference",
    "Explainable ML",
    "Luxembourg",
  ],
  openGraph: {
    title: "Kaan Kaya — Data Scientist · Agentic AI & Decision Systems",
    description:
      "Self-healing agentic systems (Strands Agents & AWS AgentCore), explainable ML, and causal decision platforms.",
    url: "https://yasarkaankaya.com",
    siteName: "Kaan Kaya",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          themes={["light", "dark", "system", "read"]}
          enableSystem
          disableTransitionOnChange
          forcedTheme={undefined}
        >
          {children}
        </ThemeProvider>
        {/* 100% privacy-first analytics */}
        <Script
          data-collect-dnt="true"
          src="https://scripts.simpleanalyticscdn.com/latest.js"
          strategy="afterInteractive"
        />
        <noscript>
          <img
            src="https://queue.simpleanalyticscdn.com/noscript.gif?collect-dnt=true"
            alt=""
            referrerPolicy="no-referrer-when-downgrade"
          />
        </noscript>
      </body>
    </html>
  );
}
