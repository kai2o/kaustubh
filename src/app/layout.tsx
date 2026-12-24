import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kaustubh — Full-Stack Developer (Freelance)",
  description:
    "Kaustubh is a full-stack developer based in Navi Mumbai, India. Specializing in Laravel, React, Angular, .NET, TypeScript, and Python. Open to freelance work on Fiverr.",
  openGraph: {
    title: "Kaustubh — Full-Stack Developer",
    description:
      "Freelance full-stack developer — Laravel, React, Angular, .NET, TypeScript, Python. Available on Fiverr.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaustubh — Full-Stack Developer",
    description: "Freelance full-stack developer available on Fiverr.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: React.PropsWithChildren) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
