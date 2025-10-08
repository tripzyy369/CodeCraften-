import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "CodeCraften",
  description: "A modern web application built with Next.js",
  icons: {
    icon: [
      { url: '/images/logo/Favicon_bg.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/logo/Favicon_bg.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/images/logo/Favicon_bg.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
