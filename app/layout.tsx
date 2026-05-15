import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zaid Muslim — AI Developer & Automation Engineer",
  description:
    "I build AI systems and workflow automations that solve real business problems. Specializing in NLP, RAG pipelines, deep learning, and n8n automations.",
  keywords: [
    "AI developer",
    "automation engineer",
    "n8n",
    "RAG",
    "NLP",
    "machine learning",
    "workflow automation",
    "Zaid Muslim",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-bg text-text antialiased">{children}</body>
    </html>
  );
}
