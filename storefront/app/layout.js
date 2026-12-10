import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navigation from "@/components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3001"),
  title: {
    default: "Gizmora",
    template: "%s | Gizmora",
  },
  description: "Online shop in Bangladesh. Order now with cash on delivery.",
  openGraph: {
    siteName: "gizmorabd.com",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <Navigation />
          <div className="flex-1">{children}</div>
          <footer className="bg-gray-700 py-4 text-center text-white">
            © 2026 eCommerce App. All rights reserved.
          </footer>
        </Providers>
      </body>
    </html>
  );
}
