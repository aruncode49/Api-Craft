import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ClientProvider } from "@/lib/queryClientProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Api Craft",
  description: "Build, test and explore APIs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full", "antialiased", inter.variable)}>
      <body suppressHydrationWarning>
        <ClientProvider>
          <ClerkProvider>{children}</ClerkProvider>
        </ClientProvider>
      </body>
    </html>
  );
}
