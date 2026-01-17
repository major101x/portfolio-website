import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Freelance Web Developer",
  description: "Fast MVPs for early-stage founders.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-background text-text-primary antialiased`}
      >
        <div className="max-w-5xl mx-auto px-6">
          <Navigation />
          <main className="min-h-[calc(100vh-150px)] pt-24">{children}</main>
          <footer className="py-12 text-center text-sm text-text-secondary border-t border-border/40 mt-20">
            © {new Date().getFullYear()} Major. All rights reserved.
          </footer>
        </div>
      </body>
    </html>
  );
}
